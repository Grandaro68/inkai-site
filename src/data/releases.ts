// RELEASES — newest first. Add a new object at the top of the list.
// Only fill what is verified: leave `label` empty rather than guessing.
import type { ImageMetadata } from 'astro';
import type { L } from './site';
import systemArt from '../assets/media/release_system_artwork.jpg';

export type Release = {
  id: string;
  title: string;
  artists: string; // display credit
  date: string; // YYYY-MM-DD
  type: L;
  label?: string;
  artwork: ImageMetadata;
  durationISO?: string; // e.g. PT3M58S
  soundcloud?: string; // track URL, used for the on-site player
  note?: L;
  links: { label: string; url: string }[];
};

export const releases: Release[] = [
  {
    id: 'system',
    title: 'System (feat. MOKSHA)',
    artists: 'INKAÏ, MOKSHA',
    date: '2026-03-06',
    type: { en: 'Single', fr: 'Single' },
    artwork: systemArt,
    durationISO: 'PT3M58S',
    soundcloud: 'https://soundcloud.com/inkaidj/system-inkai-x-moksha',
    note: {
      en: 'A collaboration with MOKSHA. Four minutes of techno, released as a single in March 2026.',
      fr: 'Une collaboration avec MOKSHA. Quatre minutes de techno, sorties en single en mars 2026.',
    },
    links: [
      { label: 'SoundCloud', url: 'https://soundcloud.com/inkaidj/system-inkai-x-moksha' },
      { label: 'Apple Music', url: 'https://music.apple.com/album/system-feat-moksha-single/1881365390' },
      { label: 'Deezer', url: 'https://www.deezer.com/album/929093961' },
      { label: 'Amazon Music', url: 'https://music.amazon.com/artists/B0GVZMMB4R' },
    ],
  },
];
