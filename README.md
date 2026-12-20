# Week-end jeux & tournois · Ludothèque Toujouchouette

Astro site for the tournament weekend (30 avril – 2 mai 2027, Préverenges).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where to edit

| What | File |
| --- | --- |
| Venue, contact email, logo path, year, registration form URL | `src/data/event.ts` |
| Registrations (Google Sheet + Apps Script) | [`google-sheets/README.md`](google-sheets/README.md) |
| All texts, FR + EN (dates, menu labels, left-panel sections…) | `src/i18n/ui.ts` |
| Left-panel structure | `src/components/HomePage.astro` |
| Menu sections | `SECTION_IDS` in `src/data/event.ts` + labels in `src/i18n/ui.ts` + matching `<section id>` in `HomePage.astro` |
| Tournaments (one folder each) | `src/content/tournaments/<slug>/fr.md` + `en.md` |
| Colours / layout | `src/styles/global.css` |

### Languages

French is the default (`/`, `/tournois/<slug>/`), English lives under `/en/` (`/en/tournaments/<slug>/`).
The FR/EN switcher (top right) keeps the current page and section.

### Tournament front-matter (`fr.md`)

```yaml
title: "Blood Bowl"
tagline: "Optional subtitle"
order: 1            # 1–6 = outer hexes (clockwise from top), 7 = centre hex
seats: 12
registered: 0       # free seats = seats − registered; once the registration sheet is wired,
                    # live counts from the sheet replace both in the browser (see google-sheets/)
openAccess: false   # true = "Accès libre" (no seat counter)
days: [sam, dim]    # ven | sam | dim
color: "#e4572e"
icon: "🏈"          # shown when there is no artwork
image: /hexes/bloodbowl.png   # optional hex artwork, put the file in public/hexes/
registrationUrl: https://…    # optional external link; otherwise the button opens the site form
```

The markdown body becomes the tournament page content (rules, schedule, etc.).

`en.md` only contains the English text, plus optional `title:` / `tagline:` overrides —
seats, days, colour etc. always come from `fr.md`. If `en.md` is missing, the English page
shows the French text with a notice.

### Logo

Drop the club logo into `public/` and set `logo` in `src/data/event.ts`.

## Deployment (Netlify)

`netlify.toml` holds the whole configuration (build command `npm run build`, publish directory `dist`, Node 24).
In Netlify: **Add new site → Import an existing project → GitHub → `tournoi-toujouchouette`**; the settings are
picked up automatically. Every push to `main` redeploys the site.

Once the final domain is known, set `site` in `astro.config.mjs`.
