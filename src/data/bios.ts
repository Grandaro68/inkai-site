// BIOGRAPHIES — three lengths, two languages. Paragraphs are separated by a blank line.
// These texts feed the About page, the press kit, the copy buttons and the .txt downloads.
// Facts only: do not add venues, labels or figures that are not confirmed.
import type { L } from './site';

export type BioKey = 'short' | 'standard' | 'extended';

export const bioLabels: Record<BioKey, L> = {
  short: { en: 'Short bio', fr: 'Bio courte' },
  standard: { en: 'Standard bio', fr: 'Bio standard' },
  extended: { en: 'Extended bio', fr: 'Bio longue' },
};

export const bios: Record<BioKey, L> = {
  short: {
    en: `INKAÏ is a DJ and producer based between Paris and Brussels. Her sets move through techno, hardgroove and techno-trance at 140–160 BPM: percussive, hypnotic, physical. DJ and president of the collective La Commune Records, she has played clubs, independent events and radio in France, Spain and China.`,
    fr: `INKAÏ est DJ et productrice, basée entre Paris et Bruxelles. Ses sets traversent la techno, le hardgroove et la techno-trance, entre 140 et 160 BPM : percussifs, hypnotiques, physiques. DJ et présidente du collectif La Commune Records, elle a joué en club, en événement indépendant et en radio, en France, en Espagne et en Chine.`,
  },
  standard: {
    en: `INKAÏ is a DJ and producer based between Paris and Brussels, working across techno, hardgroove and techno-trance, usually between 140 and 160 BPM.

Her sets are built for the body first: percussive grooves and long hypnotic stretches, cut with existential voices. Behind the decks she keeps things minimal and focused, somewhere between raw power and introspection.

She came to music after several years of humanitarian work, and that background still shapes how she thinks about a dancefloor: as a collective space. It is also the idea behind La Commune Records, the collective she presides over and plays for.

Since 2025 she has performed in France, Spain and China, in clubs, at independent events and on radio. Her single System (feat. MOKSHA) was released in March 2026.`,
    fr: `INKAÏ est DJ et productrice, basée entre Paris et Bruxelles. Elle évolue entre techno, hardgroove et techno-trance, le plus souvent entre 140 et 160 BPM.

Ses sets s’adressent d’abord au corps : des grooves percussifs, de longues plages hypnotiques, traversées de voix existentielles. Derrière les platines, elle reste minimale et concentrée, entre puissance brute et introspection.

Elle est venue à la musique après plusieurs années de travail humanitaire, et ce parcours nourrit encore sa façon de penser le dancefloor : comme un espace collectif. C’est aussi l’idée de La Commune Records, le collectif qu’elle préside et pour lequel elle joue.

Depuis 2025, elle s’est produite en France, en Espagne et en Chine, en club, en événement indépendant et en radio. Son single System (feat. MOKSHA) est sorti en mars 2026.`,
  },
  extended: {
    en: `INKAÏ is a DJ and producer based between Paris and Brussels. She works across techno, hardgroove and techno-trance, usually between 140 and 160 BPM, a range she uses to move from rolling, percussive passages to faster and more euphoric ones within the same set.

Her sets are built for the body first. Percussive grooves carry long hypnotic stretches; existential voices cut through them and give the room something to hold on to. Behind the decks she keeps things minimal and focused, somewhere between raw power and introspection. Nothing is there for decoration.

She came to music after several years of humanitarian work. That background still shapes how she thinks about a dancefloor: as a collective space, where people who do not know each other agree, for a few hours, to move together. The same idea runs through La Commune Records, the collective she presides over and plays for.

Since her first dates in 2025 she has performed in three countries. In Spain, she has played the Villa Weekend gatherings by (Promised) Wax in Madrid and Barcelona. In China, she has played club nights in Dongguan and Guangzhou and a radio session on 8 Square Radio. In France, she plays with La Commune Records in Paris.

As a producer, she released the single System (feat. MOKSHA) in March 2026, and new material is in progress.

In July 2026 she recorded VORST in Brussels, a 72-minute filmed set with pole dancer Eva Maria Kotorova, produced by Bstudio.photo. The film puts her music next to a body in motion, outdoors, with no stage between the two. It is the most direct way to hear and see what she does.`,
    fr: `INKAÏ est DJ et productrice, basée entre Paris et Bruxelles. Elle évolue entre techno, hardgroove et techno-trance, le plus souvent entre 140 et 160 BPM, une amplitude qui lui permet de passer, dans un même set, de passages roulants et percussifs à d’autres plus rapides et plus euphoriques.

Ses sets s’adressent d’abord au corps. Des grooves percussifs portent de longues plages hypnotiques ; des voix existentielles les traversent et donnent à la salle un point d’appui. Derrière les platines, elle reste minimale et concentrée, entre puissance brute et introspection. Rien n’est là pour décorer.

Elle est venue à la musique après plusieurs années de travail humanitaire. Ce parcours nourrit encore sa façon de penser le dancefloor : un espace collectif, où des gens qui ne se connaissent pas acceptent, pour quelques heures, de bouger ensemble. La même idée traverse La Commune Records, le collectif qu’elle préside et pour lequel elle joue.

Depuis ses premières dates en 2025, elle s’est produite dans trois pays. En Espagne, elle a joué aux Villa Weekend de (Promised) Wax, à Madrid et à Barcelone. En Chine, elle a joué en club à Dongguan et à Guangzhou, ainsi qu’en session sur 8 Square Radio. En France, elle joue avec La Commune Records à Paris.

Côté production, elle a sorti le single System (feat. MOKSHA) en mars 2026, et de nouveaux titres sont en préparation.

En juillet 2026, elle a enregistré VORST à Bruxelles, un set filmé de 72 minutes avec la pole danseuse Eva Maria Kotorova, produit par Bstudio.photo. Le film place sa musique à côté d’un corps en mouvement, en extérieur, sans scène entre les deux. C’est la manière la plus directe d’entendre et de voir ce qu’elle fait.`,
  },
};

export const wordCount = (s: string) => s.trim().split(/\s+/).length;
