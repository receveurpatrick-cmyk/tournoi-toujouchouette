import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { DAY_ORDER, type DayKey } from '../data/event';
import { ui, type Lang } from '../i18n/ui';

type Base = CollectionEntry<'tournaments'>;

/** A tournament with its text resolved for one language (falls back to French). */
export type Tournament = {
  id: string;
  data: Base['data'];
  /** Entry whose markdown body should be rendered. */
  body: Base | CollectionEntry<'tournamentsEn'>;
  /** True when the requested translation is missing and French is shown. */
  fallback: boolean;
};

export async function getTournaments(lang: Lang): Promise<Tournament[]> {
  const all = (await getCollection('tournaments')).sort((a, b) => a.data.order - b.data.order);
  return Promise.all(
    all.map(async entry => {
      if (lang === 'fr') return { id: entry.id, data: entry.data, body: entry, fallback: false };
      const tr = await getEntry('tournamentsEn', entry.id);
      if (!tr) return { id: entry.id, data: entry.data, body: entry, fallback: true };
      return {
        id: entry.id,
        data: { ...entry.data, title: tr.data.title ?? entry.data.title, tagline: tr.data.tagline ?? entry.data.tagline },
        body: tr,
        fallback: false,
      };
    }),
  );
}

/** "Samedi" for a single day, "Sam – Dim" / "Ven – Dim" for a range. */
export function formatDays(days: readonly DayKey[], lang: Lang): string {
  const D = ui[lang].days;
  const sorted = [...days].sort((a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b));
  if (sorted.length === 1) return D[sorted[0]].long;
  const contiguous = sorted.every((d, i) => i === 0 || DAY_ORDER.indexOf(d) === DAY_ORDER.indexOf(sorted[i - 1]) + 1);
  if (contiguous) return `${D[sorted[0]].short} – ${D[sorted[sorted.length - 1]].short}`;
  return sorted.map(d => D[d].short).join(' & ');
}

export function seatInfo(t: Tournament, lang: Lang) {
  const { seats, registered, openAccess } = t.data;
  const s = ui[lang].seats;
  const free = Math.max(0, seats - registered);
  return {
    free,
    total: seats,
    percentTaken: Math.min(100, Math.round((registered / seats) * 100)),
    full: !openAccess && free === 0,
    label: openAccess ? s.openAccess(seats) : s.free(free, seats),
  };
}

/** "50 CHF", "Gratuit", or undefined while the price is not announced. */
export function priceLabel(t: Tournament, lang: Lang): string | undefined {
  const { price } = t.data;
  if (price === undefined) return undefined;
  return price === 0 ? ui[lang].price.free : ui[lang].price.amount(price);
}
