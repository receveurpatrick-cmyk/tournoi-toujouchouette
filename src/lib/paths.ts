import { getTournaments } from './tournaments';
import type { Lang } from '../i18n/ui';

/** getStaticPaths helper shared by the FR and EN tournament routes. */
export async function tournamentPaths(lang: Lang) {
  // Tournaments that are not ready yet get no page (they are greyed out and not linked).
  const tournaments = (await getTournaments(lang)).filter(x => x.data.ready);
  return tournaments.map((tournament, i) => ({
    params: { slug: tournament.id },
    props: {
      lang,
      tournament,
      prev: tournaments[(i - 1 + tournaments.length) % tournaments.length],
      next: tournaments[(i + 1) % tournaments.length],
    },
  }));
}
