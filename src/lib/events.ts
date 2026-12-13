import { events, type TourEvent } from '../data/events';
import type { Lang } from './i18n';

/** Today's date (YYYY-MM-DD) in a time zone, shifted back 12 h so a club night
 *  stays "upcoming" until noon the day after. */
export const todayIn = (tz: string, now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(
    new Date(now.getTime() - 12 * 3600 * 1000),
  );

export const isUpcoming = (e: TourEvent, now = new Date()) => e.date >= todayIn(e.tz, now);

export const upcoming = (now = new Date()) =>
  events.filter((e) => isUpcoming(e, now)).sort((a, b) => a.date.localeCompare(b.date));
export const past = (now = new Date()) =>
  events.filter((e) => !isUpcoming(e, now)).sort((a, b) => b.date.localeCompare(a.date));
export const selectedPast = (now = new Date()) => past(now).filter((e) => e.selected && e.status === 'confirmed');
export const nextDate = (now = new Date()) => upcoming(now).find((e) => e.status !== 'cancelled');

const d = (iso: string) => new Date(`${iso}T12:00:00Z`);
/** 30.01.2027 */
export const numDate = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}`;
/** Saturday 30 January 2027 / samedi 30 janvier 2027 */
export const longDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d(iso));
export const monthYear = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d(iso));
