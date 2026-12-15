import { getTournaments } from './tournaments';
import type { Lang } from '../i18n/ui';

/** getStaticPaths helper shared by the FR and EN tournament routes. */
export async function tournamentPaths(lang: Lang) {
  const tournaments = await getTournaments(lang);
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
