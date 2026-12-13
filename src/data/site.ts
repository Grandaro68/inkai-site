// ─────────────────────────────────────────────────────────────
// ARTIST PROFILE — the one place for name, positioning, contacts.
// Text that exists in two languages is written { en: '…', fr: '…' }.
// ─────────────────────────────────────────────────────────────
export type L = { en: string; fr: string };

export const site = {
  name: 'INKAÏ', // official display name, always with the diaeresis
  nameAscii: 'INKAI', // search variant only (metadata), never displayed as the name
  url: 'https://inkaidj.com',

  tagline: { en: 'Techno / Hardgroove', fr: 'Techno / Hardgroove' } as L,
  role: { en: 'DJ & Producer', fr: 'DJ & productrice' } as L,
  base: { en: 'Paris · Brussels', fr: 'Paris · Bruxelles' } as L,
  genres: ['Techno', 'Hardgroove', 'Techno-trance'],
  bpm: '140–160',
  territories: { en: 'France · Spain · China', fr: 'France · Espagne · Chine' } as L,

  collective: {
    name: 'La Commune Records',
    url: 'https://www.instagram.com/lacommune.records/',
    role: { en: 'DJ & president', fr: 'DJ & présidente' } as L,
  },

  // Booking & management contact shown across the site
  contact: {
    name: 'Antoine Roblin',
    role: { en: 'Management & booking', fr: 'Management & booking' } as L,
    email: 'inkaidj.management@gmail.com',
  },

  // Legal notice
  legal: {
    publisher: 'Antoine Roblin',
    email: 'antoine.roblin97@gmail.com',
    host: 'GitHub, Inc. — 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA — https://pages.github.com',
    updated: '2026-12-13',
  },

  // Cookieless statistics (GoatCounter). Leave empty to disable.
  // Once the account exists, put its code here, e.g. 'inkai' for inkai.goatcounter.com
  goatcounter: 'inkai',
};
