// Prints the built press-kit pages to PDF, so the PDF always matches the site.
// Run after `npm run build`:  npm run epk:pdf
import { chromium } from 'playwright';
import fs from 'node:fs';
import { serve } from './serve.mjs';

const jobs = [
  ['/epk/', 'dist/press/INKAI_EPK.pdf'],
  ['/fr/epk/', 'dist/press/INKAI_EPK_FR.pdf'],
];
const s = await serve();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ media: 'print' });
for (const [path, out] of jobs) {
  await page.goto(s.url + path, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
    await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; })));
    await document.fonts.ready;
  });
  await page.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: '13mm', right: '13mm', bottom: '13mm', left: '13mm' } });
  console.log(`${out}  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}
await browser.close();
s.close();
