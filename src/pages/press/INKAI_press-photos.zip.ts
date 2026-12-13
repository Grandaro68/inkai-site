// Builds the press-photo archive from the same list the press kit displays,
// so the page and the ZIP can never drift apart. Files are stored untouched.
import fs from 'node:fs';
import { zipSync } from 'fflate';
import type { APIRoute } from 'astro';
import { pressPhotos, pressUsage } from '../../data/press';
import { site } from '../../data/site';

export const GET: APIRoute = () => {
  const files: Record<string, [Uint8Array, { level: 0 }]> = {};
  for (const p of pressPhotos) {
    files[`INKAI_press-photos/${p.file}`] = [new Uint8Array(fs.readFileSync(`public/press/photos/${p.file}`)), { level: 0 }];
  }
  const readme = [
    `${site.name} — press photos`, `${site.url}/epk/`, '',
    ...pressPhotos.map((p) => `${p.file} — ${p.caption.en}${p.credit ? ` — © ${p.credit}` : ''}`), '',
    pressUsage.en, '', pressUsage.fr, '',
    `Contact: ${site.contact.name} — ${site.contact.email}`, '',
  ].join('\r\n');
  files['INKAI_press-photos/README.txt'] = [new TextEncoder().encode(readme), { level: 0 }];
  return new Response(zipSync(files) as unknown as BodyInit, { headers: { 'Content-Type': 'application/zip' } });
};
