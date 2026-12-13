// QA helper: automated checks on the built site (dist/). Run after `npm run build && npm run epk:pdf`.
//   node scripts/qa-checks.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { serve } from './serve.mjs';

const pages = ['/', '/music/', '/dates/', '/about/', '/epk/', '/booking/', '/legal/', '/privacy/'];
const all = [...pages, ...pages.map((p) => '/fr' + p)];
const widths = [360, 390, 768, 1024, 1440, 1920];
let fail = 0;
const ok = (cond, msg) => { if (!cond) { fail++; console.log('  ✗ ' + msg); } };

// 1. Internal links and assets resolve
const exists = (u) => { const f = path.join('dist', decodeURIComponent(u.split('#')[0].split('?')[0])); return fs.existsSync(f) && (fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html'))); };
let nLinks = 0;
for (const p of [...all, '/404.html']) {
  const html = fs.readFileSync(path.join('dist', p.endsWith('.html') ? p : p + 'index.html'), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { nLinks++; ok(exists(m[1]), `${p}: broken internal link ${m[1]}`); }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) { const u = part.trim().split(' ')[0]; nLinks++; ok(exists(u), `${p}: broken srcset ${u}`); }
  ok(/<title>[^<]{10,70}<\/title>/.test(html), `${p}: title length`);
  if (!p.includes('404')) {
    ok(/<link rel="canonical"/.test(html), `${p}: canonical`);
    ok((html.match(/hreflang=/g) || []).length >= 3, `${p}: hreflang`);
    const d = html.match(/name="description" content="([^"]*)"/); ok(d && d[1].length >= 70 && d[1].length <= 175, `${p}: description length ${d && d[1].length}`);
  }
  ok((html.match(/<h1[ >]/g) || []).length === 1, `${p}: exactly one h1`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) { try { JSON.parse(m[1]); } catch { ok(false, `${p}: invalid JSON-LD`); } }
  ok(!/INKAI(?![_\w.-])/.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\(INKAI\)/g, '')), `${p}: name displayed without diaeresis`);
}
console.log(`Static checks: ${nLinks} internal links/assets on ${all.length + 1} pages`);
const titles = all.map((p) => fs.readFileSync(path.join('dist', p, 'index.html'), 'utf8').match(/<title>(.*?)<\/title>/)[1]);
ok(new Set(titles).size === titles.length, 'titles are not unique');

// 2. Browser checks
const s = await serve();
const browser = await chromium.launch();
const third = new Set();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  page.on('request', (r) => { if (!r.url().startsWith(s.url) && !r.url().startsWith('data:')) third.add(new URL(r.url()).host); });
  page.on('pageerror', (e) => ok(false, `JS error: ${e.message}`));
  for (const p of all) {
    await page.goto(s.url + p, { waitUntil: 'load' });
    const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(o <= 0, `${p} @${w}: horizontal overflow ${o}px`);
    if (w === 360) {
      const small = await page.evaluate(() => [...document.querySelectorAll('a,button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 24 || r.width < 24) && !e.closest('p, dd, li span') ; }).map((e) => e.textContent.trim().slice(0, 30)));
      ok(small.length === 0, `${p} @360: targets under 24px: ${small.join(' | ')}`);
    }
  }
  await ctx.close();
}
console.log(`Responsive: ${all.length} pages × ${widths.length} widths`);
// The cookieless statistics counter is the one accepted third party.
const stats = [...third].filter((h) => h === 'gc.zgo.at' || h.endsWith('.goatcounter.com'));
const other = [...third].filter((h) => !stats.includes(h));
ok(other.length === 0, `third-party requests on load: ${other.join(', ')}`);
console.log(`Third-party requests before any click: ${other.length} (statistics counter: ${stats.join(', ') || 'off'})`);

// 3. Interactions
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await ctx.newPage();
await page.goto(s.url + '/epk/');
await page.click('[data-copy-from="bio-short"]');
const clip = await page.evaluate(() => navigator.clipboard.readText());
ok(clip.startsWith('INKAÏ is a DJ and producer'), 'copy bio');
await page.click('[data-copy="url"]');
ok((await page.evaluate(() => navigator.clipboard.readText())).endsWith('/epk/'), 'copy EPK link');
const reqs = [];
page.on('request', (r) => reqs.push(r.url()));
await page.goto(s.url + '/music/');
await page.route('**youtube-nocookie.com/**', (r) => r.fulfill({ body: 'ok' }));
await page.route('**soundcloud.com/**', (r) => r.fulfill({ body: 'ok' }));
ok(!reqs.some((u) => /youtube|soundcloud\.com\/player|ytimg|sndcdn/.test(u)), 'no player before click');
await page.click('[data-embed="youtube"]');
ok(await page.locator('iframe[src*="youtube-nocookie.com/embed/FbGIJd-OClI"]').count() === 1, 'YouTube loads on click');
await page.click('[data-embed="soundcloud"]');
ok(await page.locator('iframe[src*="w.soundcloud.com/player"]').count() === 1, 'SoundCloud loads on click');
await page.goto(s.url + '/booking/');
await page.click('.social-list [data-wechat-open]');
ok(await page.locator('dialog.wechat[open]').count() === 1, 'WeChat dialog opens');
await page.waitForFunction(() => document.querySelector('dialog.wechat img').complete, null, { timeout: 5000 }).catch(() => {});
ok(await page.evaluate(() => { const i = document.querySelector('dialog.wechat img'); return i.complete && i.naturalWidth === 1110; }), 'WeChat QR served at original size');
await page.keyboard.press('Escape');
ok(await page.locator('dialog.wechat[open]').count() === 0, 'WeChat dialog closes with Escape');
const mailto = await page.getAttribute('[data-track="booking-template"]', 'href');
ok(mailto.startsWith('mailto:inkaidj.management@gmail.com?subject='), 'booking mail template');
// keyboard: first Tab reaches the skip link
await page.goto(s.url + '/');
await page.keyboard.press('Tab');
ok(await page.evaluate(() => document.activeElement.classList.contains('skip')), 'skip link is first focus');
await ctx.close();

// 4. Dates: the day after the next event, it must leave "Upcoming" without a rebuild
const ctx2 = await browser.newContext();
const p2 = await ctx2.newPage();
await p2.addInitScript(() => { const t = new Date('2027-02-01T10:00:00Z').getTime(); Date.now = () => t; });
await p2.goto(s.url + '/dates/');
ok(await p2.locator('[data-upcoming] li').count() === 0, 'passed date left the upcoming list');
ok((await p2.locator('[data-past-list] li').first().innerText()).includes('30.01.2027'), 'passed date tops the history');
ok(await p2.locator('[data-upcoming-empty]').isVisible(), 'empty-state message shown');
await p2.goto(s.url + '/');
ok(await p2.locator('[data-next-empty]').isVisible() && !(await p2.locator('[data-next-date]').isVisible()), 'home swaps next date for fallback');
// the evening of the event (22:00 Paris) it is still upcoming
const p3 = await (await browser.newContext()).newPage();
await p3.addInitScript(() => { const t = new Date('2027-01-30T21:00:00Z').getTime(); Date.now = () => t; });
await p3.goto(s.url + '/dates/');
ok(await p3.locator('[data-upcoming] li').count() === 1, 'event still upcoming on the night');
console.log('Interactions and date roll-over checked');

// 5. Downloads
for (const f of ['press/INKAI_press-photos.zip', 'press/INKAI_bio_EN.txt', 'press/INKAI_bio_FR.txt', 'press/INKAI_EPK.pdf', 'press/INKAI_EPK_FR.pdf', 'social/INKAI_wechat-qr.jpg', 'og.jpg', 'sitemap-index.xml', 'robots.txt', 'CNAME', 'privacy.html', 'terms.html', 'cookies.html', 'cookies-settings.html'])
  ok(fs.existsSync('dist/' + f) && fs.statSync('dist/' + f).size > 10, `missing ${f}`);

await browser.close(); s.close();
console.log(fail ? `\n${fail} CHECK(S) FAILED` : '\nALL CHECKS PASSED');
process.exit(fail ? 1 : 0);
