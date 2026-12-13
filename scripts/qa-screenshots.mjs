// QA helper: screenshots of the built site at the reference widths.
// Usage: node scripts/qa-screenshots.mjs <outDir> [paths, comma separated] [widths, comma separated] [full|fold]
import { chromium } from 'playwright';
import fs from 'node:fs';
import { serve } from './serve.mjs';

const out = process.argv[2] ?? 'qa-shots';
const paths = (process.argv[3] ?? '/,/music/,/dates/,/about/,/epk/,/booking/').split(',');
const widths = (process.argv[4] ?? '360,390,768,1024,1440,1920').split(',').map(Number);
const full = (process.argv[5] ?? 'full') === 'full';
fs.mkdirSync(out, { recursive: true });
const s = await serve();
const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 780 : w < 1100 ? 1024 : 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(s.url + p, { waitUntil: 'networkidle' });
    // trigger lazy images
    if (full) { await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); await Promise.race([Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; }))), new Promise((r) => setTimeout(r, 4000))]); }); await page.waitForTimeout(300); }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const name = `${out}/${p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home'}-${w}.jpg`;
    await page.screenshot({ path: name, fullPage: full, type: 'jpeg', quality: 70 });
    console.log(`${name}  h-overflow=${overflow}px`);
  }
  await ctx.close();
}
await browser.close();
s.close();
