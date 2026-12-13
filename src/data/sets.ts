// DJ SETS, LIVE RECORDINGS, RADIO SHOWS — newest first.
import type { ImageMetadata } from 'astro';
import type { L } from './site';
import vorstThumb from '../assets/media/set_vorst_thumbnail.jpg';

export type SetKind = 'dj-set' | 'live-recording' | 'radio-show';
export type DjSet = {
  id: string;
  kind: SetKind;
  title: string;
  place: L;
  recorded: L; // free text, e.g. "July 2026"
  published: string; // YYYY-MM-DD (upload date)
  durationISO: string;
  durationLabel: string;
  youtubeId?: string;
  thumbnail: ImageMetadata;
  description: L;
  credits: { role: L; name: string }[];
};

export const sets: DjSet[] = [
  {
    id: 'vorst',
    kind: 'dj-set',
    title: 'VORST',
    place: { en: 'Brussels', fr: 'Bruxelles' },
    recorded: { en: 'July 2026', fr: 'Juillet 2026' },
    published: '2026-12-08',
    durationISO: 'PT1H12M3S',
    durationLabel: '72 min',
    youtubeId: 'FbGIJd-OClI',
    thumbnail: vorstThumb,
    description: {
      en: 'A 72-minute set filmed outdoors in Brussels, at dusk, between the trees. INKAÏ plays; pole dancer Eva Maria Kotorova answers in movement. One way of showing how her music and a body in motion share the same space.',
      fr: 'Un set de 72 minutes filmé en extérieur à Bruxelles, à la tombée du jour, entre les arbres. INKAÏ joue ; la pole danseuse Eva Maria Kotorova répond par le mouvement. Une manière de montrer comment sa musique et un corps en mouvement partagent le même espace.',
    },
    credits: [
      { role: { en: 'DJ', fr: 'DJ' }, name: 'INKAÏ' },
      { role: { en: 'Pole dance', fr: 'Pole dance' }, name: 'Eva Maria Kotorova' },
      { role: { en: 'Film & edit', fr: 'Film & montage' }, name: 'Bstudio.photo' },
    ],
  },
];

export const kindLabel: Record<SetKind, L> = {
  'dj-set': { en: 'DJ set', fr: 'DJ set' },
  'live-recording': { en: 'Live recording', fr: 'Enregistrement live' },
  'radio-show': { en: 'Radio show', fr: 'Émission radio' },
};
