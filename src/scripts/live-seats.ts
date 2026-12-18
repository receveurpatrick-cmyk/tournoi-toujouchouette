/**
 * Replaces the build-time seat counts (front-matter `seats` / `registered`) with live ones from the
 * registrations sheet — the Apps Script web app answers GET requests with, per tournament slug:
 *   { seats: number, confirmed: number }
 *
 * Markup contract:
 *   [data-seats="<slug>"]   root element; gets the `full` class toggled
 *     [data-seats-text=key] inside (or on) the root; text replaced, key ∈ seatInfo().texts
 *     [data-seats-bar]      inside the root; width set to the percentage of seats taken
 *   [data-seats-aria]       optional on the root: prefix of its aria-label
 * If the request fails, the build-time numbers simply stay.
 */
import { event } from '../data/event';
import { LANGS, type Lang } from '../i18n/ui';
import { seatInfo, type SeatTextKey } from '../lib/seats';

type Live = Record<string, { seats: number; confirmed: number }>;

export async function initLiveSeats() {
  const roots = [...document.querySelectorAll<HTMLElement>('[data-seats]')];
  if (!event.registration.endpoint || roots.length === 0) return;

  const htmlLang = document.documentElement.lang as Lang;
  const lang = LANGS.includes(htmlLang) ? htmlLang : 'fr';

  let live: Live;
  try {
    const res = await fetch(event.registration.endpoint, { signal: AbortSignal.timeout(10000) });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);
    live = data.tournaments;
  } catch (err) {
    console.warn('Live seat counts unavailable, showing build-time numbers.', err);
    return;
  }

  for (const root of roots) {
    const t = live[root.dataset.seats!];
    if (!t || !t.seats) continue;
    const info = seatInfo({ seats: t.seats, registered: t.confirmed, openAccess: false }, lang);

    root.classList.toggle('full', info.full);
    const texts = [root, ...root.querySelectorAll<HTMLElement>('[data-seats-text]')].filter(el => el.dataset.seatsText);
    for (const el of texts) el.textContent = info.texts[el.dataset.seatsText as SeatTextKey] ?? el.textContent;
    for (const bar of root.querySelectorAll<HTMLElement>('[data-seats-bar]')) bar.style.width = `${info.percentTaken}%`;
    if (root.dataset.seatsAria) root.setAttribute('aria-label', root.dataset.seatsAria + info.texts.hex);
  }
}
