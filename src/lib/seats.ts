import { ui, type Lang } from '../i18n/ui';

/**
 * Seat maths + wording, shared by the server render (front-matter numbers) and the browser
 * (live numbers from the registrations sheet, see src/scripts/live-seats.ts).
 */
export type SeatInput = { seats: number; registered: number; openAccess: boolean };

export function seatInfo({ seats, registered, openAccess }: SeatInput, lang: Lang) {
  const s = ui[lang].seats;
  const tt = ui[lang].tournament;
  const free = Math.max(0, seats - registered);
  const full = !openAccess && free === 0;
  return {
    free,
    total: seats,
    percentTaken: seats ? Math.min(100, Math.round((registered / seats) * 100)) : 0,
    full,
    /** "8 / 12 places libres" (hex aria-label). */
    label: openAccess ? s.openAccess(seats) : s.free(free, seats),
    /** Each place a seat count is displayed, keyed by the `data-seats-text` attribute value. */
    texts: {
      hex: full ? s.full : openAccess ? s.openAccess(seats) : s.free(free, seats),
      row: openAccess ? s.openShort : full ? s.full : `${free} / ${seats}`,
      fact: openAccess ? s.openShort : full ? s.full : tt.seatsFree(free),
      factTotal: openAccess ? tt.seatsApprox(seats) : tt.seatsTotal(seats),
    },
  };
}

export type SeatTextKey = keyof ReturnType<typeof seatInfo>['texts'];
