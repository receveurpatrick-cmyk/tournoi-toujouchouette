import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Each tournament is a folder in src/content/tournaments/<slug>/ with:
 *  - fr.md: all settings (seats, days, colour…) + French text
 *  - en.md: optional English `title` / `tagline` + English text
 */
const folderId = ({ entry }: { entry: string }) => entry.split('/')[0];
const base = './src/content/tournaments';

const tournaments = defineCollection({
  loader: glob({ pattern: '*/fr.md', base, generateId: folderId }),
  schema: z.object({
    title: z.string(),
    /** Short line shown under the title on the tournament page. */
    tagline: z.string().optional(),
    /** Display order; the first 7 fill the hex map (7th = centre hex). */
    order: z.number(),
    /** Total number of seats. */
    seats: z.number().int().positive(),
    /** Number of seats already taken. */
    registered: z.number().int().nonnegative().default(0),
    /** Open access (e.g. board games): seats are indicative, no registration needed. */
    openAccess: z.boolean().default(false),
    /** Days the tournament runs. */
    days: z.array(z.enum(['ven', 'sam', 'dim'])).min(1),
    /** Hex accent colour. */
    color: z.string().default('#67d3e1'),
    /** Emoji / glyph shown when no hex artwork is provided. */
    icon: z.string().default('🎲'),
    /** Optional hex artwork, path relative to /public (e.g. /hexes/bloodbowl.png). */
    image: z.string().optional(),
    /**
     * Optional foreground layer (figures…) drawn over the hex `image`, same width,
     * bottom-aligned, taller so it can overflow above the hex. It pops out with a
     * parallax 3D effect (e.g. /hexes/bloodbowl-figures.webp).
     */
    imageFront: z.string().optional(),
    /** Entry fee in CHF, paid on site. 0 = free. Omit while not announced. */
    price: z.number().nonnegative().optional(),
    /**
     * Set to false while the tournament is not ready: its hex and programme entries are
     * greyed out and not clickable, and no page is generated.
     */
    ready: z.boolean().default(true),
    /** Optional external registration link. */
    registrationUrl: z.string().url().optional(),
  }),
});

/** English translations: only the text, everything else comes from fr.md. */
const tournamentsEn = defineCollection({
  loader: glob({ pattern: '*/en.md', base, generateId: folderId }),
  schema: z.object({
    title: z.string().optional(),
    tagline: z.string().optional(),
  }),
});

export const collections = { tournaments, tournamentsEn };
