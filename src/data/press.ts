// PRESS PHOTOS — the files in public/press/photos are the originals offered
// for download (never recompressed). src/assets/photos holds the same files,
// used to build light previews. To add a photo: put the file in both folders
// with the same name and add a block here.
//   credit: photographer name. Empty = "credit on request".
//   mono:   true → shown in black & white outside the press kit (off-palette colours).
import type { ImageMetadata } from 'astro';
import type { L } from './site';
import p01 from '../assets/photos/INKAI_press_01_red-light_portrait.jpg';
import p02 from '../assets/photos/INKAI_press_02_smoke_black-and-white.jpg';
import p03 from '../assets/photos/INKAI_press_03_studio_cables.jpg';
import p04 from '../assets/photos/INKAI_press_04_rooftop_skyline.jpg';
import p05 from '../assets/photos/INKAI_press_05_studio_close-up.jpg';
import p06 from '../assets/photos/INKAI_press_06_black-star_red.jpg';

export type PressPhoto = {
  id: string;
  file: string; // name inside public/press/photos
  src: ImageMetadata;
  alt: L;
  caption: L;
  credit: string;
  mono?: boolean;
};

export const pressPhotos: PressPhoto[] = [
  {
    id: '01', file: 'INKAI_press_01_red-light_portrait.jpg', src: p01, credit: '',
    alt: { en: 'INKAÏ lit in red on a rooftop at night, city towers behind her', fr: 'INKAÏ éclairée en rouge sur un toit de nuit, des tours derrière elle' },
    caption: { en: 'Portrait, red light', fr: 'Portrait, lumière rouge' },
  },
  {
    id: '02', file: 'INKAI_press_02_smoke_black-and-white.jpg', src: p02, credit: '',
    alt: { en: 'INKAÏ in black and white, backlit in smoke, arms raised', fr: 'INKAÏ en noir et blanc, à contre-jour dans la fumée, bras levés' },
    caption: { en: 'Studio, black & white', fr: 'Studio, noir et blanc' },
  },
  {
    id: '03', file: 'INKAI_press_03_studio_cables.jpg', src: p03, credit: '',
    alt: { en: 'INKAÏ standing among light stands and cables in a studio', fr: 'INKAÏ debout au milieu de pieds de projecteurs et de câbles en studio' },
    caption: { en: 'Studio, cables', fr: 'Studio, câbles' },
  },
  {
    id: '04', file: 'INKAI_press_04_rooftop_skyline.jpg', src: p04, credit: '', mono: true,
    alt: { en: 'INKAÏ seated on a rooftop ledge above a city skyline at night', fr: 'INKAÏ assise au bord d’un toit au-dessus d’une ville la nuit' },
    caption: { en: 'Rooftop, wide shot', fr: 'Toit, plan large' },
  },
  {
    id: '05', file: 'INKAI_press_05_studio_close-up.jpg', src: p05, credit: '', mono: true,
    alt: { en: 'Close-up portrait of INKAÏ with braids and silver jewellery', fr: 'Portrait serré d’INKAÏ, tresses et bijoux argentés' },
    caption: { en: 'Close-up', fr: 'Portrait serré' },
  },
  {
    id: '06', file: 'INKAI_press_06_black-star_red.jpg', src: p06, credit: '',
    alt: { en: 'INKAÏ seated inside a black four-pointed star on a red background', fr: 'INKAÏ assise dans une étoile noire à quatre branches sur fond rouge' },
    caption: { en: 'Black star, red', fr: 'Étoile noire, rouge' },
  },
];

export const pressUsage: L = {
  en: 'Photos may be used free of charge to promote and report on INKAÏ and her performances. No cropping that alters the meaning, no commercial use beyond that. Photographer credit: on request.',
  fr: 'Les photos peuvent être utilisées gratuitement pour annoncer et couvrir INKAÏ et ses performances. Pas de recadrage qui en change le sens, pas d’autre usage commercial. Crédit photo : sur demande.',
};
