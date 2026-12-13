// Structured data (schema.org). Only facts that are published on the site.
import { site } from '../data/site';
import { socials } from '../data/socials';
import type { Release } from '../data/releases';
import type { DjSet } from '../data/sets';
import type { TourEvent } from '../data/events';
import type { Lang } from './i18n';

const abs = (p: string) => new URL(p, site.url).href;
const personRef = { '@type': 'Person', '@id': `${site.url}/#artist`, name: site.name };

export const person = (lang: Lang, image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#artist`,
  name: site.name,
  alternateName: site.nameAscii,
  url: site.url,
  image: abs(image),
  jobTitle: lang === 'fr' ? 'DJ et productrice' : 'DJ and producer',
  description: `${site.tagline[lang]} — ${site.role[lang]}, ${site.base[lang]}`,
  knowsAbout: site.genres,
  memberOf: { '@type': 'Organization', name: site.collective.name, url: site.collective.url },
  sameAs: socials.filter((s) => s.url).map((s) => s.url),
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  alternateName: [site.nameAscii, `${site.nameAscii} DJ`],
  url: site.url,
  inLanguage: ['en', 'fr'],
});

export const recording = (r: Release, image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicRecording',
  name: r.title,
  byArtist: [personRef, { '@type': 'MusicGroup', name: 'MOKSHA' }],
  datePublished: r.date,
  ...(r.durationISO ? { duration: r.durationISO } : {}),
  genre: 'Techno',
  image: abs(image),
  url: r.links[0]?.url,
  sameAs: r.links.map((l) => l.url),
});

export const video = (s: DjSet, lang: Lang, image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: `${site.name} — ${s.title} (${s.place[lang]})`,
  description: s.description[lang],
  thumbnailUrl: abs(image),
  uploadDate: s.published,
  duration: s.durationISO,
  embedUrl: `https://www.youtube-nocookie.com/embed/${s.youtubeId}`,
  contentUrl: `https://www.youtube.com/watch?v=${s.youtubeId}`,
  inLanguage: lang,
});

export const musicEvent = (e: TourEvent, lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicEvent',
  name: `${site.name} — ${e.name}`,
  startDate: e.date,
  eventStatus: `https://schema.org/${e.status === 'cancelled' ? 'EventCancelled' : e.status === 'postponed' ? 'EventPostponed' : 'EventScheduled'}`,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: e.venue ?? e.name,
    address: { '@type': 'PostalAddress', ...(e.address ? { streetAddress: e.address } : {}), addressLocality: e.city[lang], addressCountry: e.cc },
  },
  performer: personRef,
  ...(e.ticketUrl ? { offers: { '@type': 'Offer', url: e.ticketUrl } } : {}),
});
