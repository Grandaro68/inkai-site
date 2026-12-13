// ─────────────────────────────────────────────────────────────
// TOUR DATES — order does not matter, the site sorts by date.
// A date moves to "Past dates" by itself the day after it happened
// (in the event's own time zone).
//
// To add a date, copy one block and change the values. Required:
// id, date, tz, name, city, country, cc, type, status.
//   status:   'confirmed' | 'cancelled' | 'postponed'
//   type:     'club' | 'festival' | 'radio' | 'event' | 'bar'
//   selected: true  → also listed under "Latest dates" (home, EPK)
//   featured: true  → highlighted row
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';
import type { L } from './site';
import boilerPoster from '../assets/media/poster_boiler-room-club_dongguan_2026-11-14.jpg';

export type EventType = 'club' | 'festival' | 'radio' | 'event' | 'bar';
export type EventStatus = 'confirmed' | 'cancelled' | 'postponed';
export type TourEvent = {
  id: string;
  date: string; // YYYY-MM-DD
  tz: string; // IANA time zone of the venue
  name: string; // event name
  venue?: string;
  organizer?: string;
  city: L;
  country: L;
  cc: string; // ISO country code
  type: EventType;
  status: EventStatus;
  note?: L;
  address?: string;
  ticketUrl?: string;
  eventUrl?: string;
  poster?: { src: ImageMetadata; credit: L };
  featured?: boolean;
  selected?: boolean;
};

const FR: L = { en: 'France', fr: 'France' };
const ES: L = { en: 'Spain', fr: 'Espagne' };
const CN: L = { en: 'China', fr: 'Chine' };

export const events: TourEvent[] = [
  {
    id: '2027-01-30-unite22-marseille',
    date: '2027-01-30',
    tz: 'Europe/Paris',
    name: 'Unité.22',
    venue: 'Unité.22',
    address: '22 rue Jobin, 13003 Marseille',
    city: { en: 'Marseille', fr: 'Marseille' },
    country: FR,
    cc: 'FR',
    type: 'club',
    status: 'confirmed',
    featured: true,
    selected: true,
    // ticketUrl: 'https://…',   ← add when the ticket link is live
  },
  {
    id: '2026-12-03-la-finca-paris',
    date: '2026-12-03',
    tz: 'Europe/Paris',
    name: 'La Finca',
    venue: 'La Finca',
    city: { en: 'Paris', fr: 'Paris' },
    country: FR,
    cc: 'FR',
    type: 'bar',
    status: 'confirmed',
  },
  {
    id: '2026-12-01-8-square-radio-guangzhou',
    date: '2026-12-01',
    tz: 'Asia/Shanghai',
    name: '8 Square Radio',
    city: { en: 'Guangzhou', fr: 'Guangzhou' },
    country: CN,
    cc: 'CN',
    type: 'radio',
    status: 'confirmed',
    selected: true,
  },
  {
    id: '2026-11-22-iron-void-guangzhou',
    date: '2026-11-22',
    tz: 'Asia/Shanghai',
    name: 'Iron Void',
    venue: 'Club Droowning',
    city: { en: 'Guangzhou', fr: 'Guangzhou' },
    country: CN,
    cc: 'CN',
    type: 'club',
    status: 'confirmed',
    note: { en: 'Surprise special guest', fr: 'Invitée surprise' },
    selected: true,
  },
  {
    id: '2026-11-14-boiler-room-club-dongguan',
    date: '2026-11-14',
    tz: 'Asia/Shanghai',
    name: 'Boiler Room (club)',
    city: { en: 'Dongguan, Guangdong', fr: 'Dongguan, Guangdong' },
    country: CN,
    cc: 'CN',
    type: 'club',
    status: 'confirmed',
    // Keep this note: the venue shares its name with the broadcast platform.
    note: {
      en: 'Club night at a Dongguan venue named Boiler Room.',
      fr: 'Soirée club dans un établissement de Dongguan nommé Boiler Room.',
    },
    poster: { src: boilerPoster, credit: { en: 'Poster: the venue', fr: 'Affiche : le club' } },
    selected: true,
  },
  {
    id: '2026-10-30-la-commune-records-paris',
    date: '2026-10-30',
    tz: 'Europe/Paris',
    name: 'La Commune Records',
    venue: 'Barge du Crous',
    organizer: 'La Commune Records',
    city: { en: 'Paris', fr: 'Paris' },
    country: FR,
    cc: 'FR',
    type: 'event',
    status: 'confirmed',
    selected: true,
  },
  {
    id: '2026-10-17-villa-weekend-barcelona',
    date: '2026-10-17',
    tz: 'Europe/Madrid',
    name: 'Villa Weekend',
    organizer: '(Promised) Wax',
    city: { en: 'Barcelona', fr: 'Barcelone' },
    country: ES,
    cc: 'ES',
    type: 'event',
    status: 'confirmed',
    selected: true,
  },
  {
    id: '2026-04-11-villa-weekend-madrid',
    date: '2026-04-11',
    tz: 'Europe/Madrid',
    name: 'Villa Weekend',
    organizer: '(Promised) Wax',
    city: { en: 'Madrid', fr: 'Madrid' },
    country: ES,
    cc: 'ES',
    type: 'event',
    status: 'confirmed',
    selected: true,
  },
  {
    id: '2025-10-19-villa-weekend-madrid',
    date: '2025-10-19',
    tz: 'Europe/Madrid',
    name: 'Villa Weekend',
    organizer: '(Promised) Wax',
    city: { en: 'Madrid', fr: 'Madrid' },
    country: ES,
    cc: 'ES',
    type: 'event',
    status: 'confirmed',
  },
];

export const typeLabel: Record<EventType, L> = {
  club: { en: 'Club', fr: 'Club' },
  festival: { en: 'Festival', fr: 'Festival' },
  radio: { en: 'Radio', fr: 'Radio' },
  event: { en: 'Event', fr: 'Événement' },
  bar: { en: 'Bar', fr: 'Bar' },
};
export const statusLabel: Record<EventStatus, L> = {
  confirmed: { en: 'Confirmed', fr: 'Confirmée' },
  cancelled: { en: 'Cancelled', fr: 'Annulée' },
  postponed: { en: 'Postponed', fr: 'Reportée' },
};
