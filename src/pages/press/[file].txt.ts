// Plain-text biographies (one file per language), generated from src/data/bios.ts.
import type { APIRoute } from 'astro';
import { bios, bioLabels, wordCount, type BioKey } from '../../data/bios';
import { site } from '../../data/site';
import { locales, type Lang } from '../../lib/i18n';

export const getStaticPaths = () => locales.map((lang) => ({ params: { file: `INKAI_bio_${lang.toUpperCase()}` }, props: { lang } }));

export const GET: APIRoute = ({ props }) => {
  const lang = props.lang as Lang;
  const keys: BioKey[] = ['short', 'standard', 'extended'];
  const body = [
    `${site.name} — ${site.tagline[lang]} — ${site.role[lang]}`,
    `${site.url}${lang === 'en' ? '' : '/' + lang}/epk/`, '',
    ...keys.flatMap((k) => [`── ${bioLabels[k][lang].toUpperCase()} (${wordCount(bios[k][lang])}) ──`, '', bios[k][lang], '', '']),
    `Booking: ${site.contact.name} — ${site.contact.email}`, '',
  ].join('\r\n');
  return new Response('﻿' + body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
