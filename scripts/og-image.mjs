// Builds the social share image (public/og.jpg, 1200×630) from the hero press photo.
// Run only when the photo or the positioning line changes:  node scripts/og-image.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';

const b64 = (f) => fs.readFileSync(f).toString('base64');
const photo = b64('public/press/photos/INKAI_press_01_red-light_portrait.jpg');
const font = b64('src/assets/fonts/Ethnocentric-Regular.otf');
const mono = b64('node_modules/@fontsource/krona-one/files/krona-one-latin-400-normal.woff2');
const star = '<svg viewBox="0 0 24 24"><path fill="#bf0426" d="M12 0c.5 8.2 3.3 11.2 12 12-8.7.8-11.5 3.8-12 12-.5-8.2-3.3-11.2-12-12 8.7-.8 11.5-3.8 12-12z"/></svg>';
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${font});font-weight:100 900}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono});font-weight:400}
body{margin:0;width:1200px;height:630px;background:#070506;color:#ede8e0;display:grid;grid-template-columns:7fr 5fr;overflow:hidden}
.t{padding:0 0 54px 60px;align-self:end}
h1{font:400 150px/1 A;margin:0 0 0 -6px}
.i{position:relative;display:inline-block}.s{position:absolute;left:50%;bottom:.9em;transform:translateX(-50%);display:flex;gap:.02em}.s svg{width:.2em;height:.2em;display:block}
p{font:400 16px M;letter-spacing:.06em;white-space:nowrap;text-transform:uppercase;margin:22px 0 0}
p+p{color:#a8a099;font-size:14px;margin-top:12px}
.p{background:url(data:image/jpeg;base64,${photo}) 50% 30%/cover;position:relative}
.p:after{content:'';position:absolute;inset:0;background:linear-gradient(to right,#070506,rgba(7,5,6,0) 30%)}
</style><div class="t"><h1>INKA<span class="i">I<span class="s">${star}${star}</span></span></h1><p>Techno / Hardgroove — DJ &amp; Producer</p><p>Paris · Brussels</p></div><div class="p"></div>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 });
await browser.close();
console.log('public/og.jpg written');
