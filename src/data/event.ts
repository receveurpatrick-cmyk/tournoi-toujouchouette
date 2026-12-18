/**
 * Language-neutral information about the event. Translated wording lives in src/i18n/ui.ts.
 */
export const event = {
  organizerUrl: "https://ludotoujouchouette.ch",
  /** Replace with the club logo (drop the file into /public and update the path). */
  logo: "/logo.svg",
  year: 2027,
  start: { iso: "2027-04-30T17:00:00+02:00" },
  end: { iso: "2027-05-02T16:00:00+02:00" },

  venue: {
    name: "Salle polyvalente du collège Les Voiles du Léman",
    building: "Bâtiment Bâbord",
    street: "Rue des Voiles-du-Léman 4",
    city: "1028 Préverenges",
    mapUrl: "https://maps.app.goo.gl/G2EHSz6bQeeT4wDt5",
    embedQuery:
      "Salle Polyvalente École Les Voiles du Léman Bâbord, Rue des Voiles-du-Léman 4, 1028 Préverenges",
  },

  registration: {
    /**
     * URL of the Google Apps Script web app that writes to the registrations sheet
     * (ends with /exec — see google-sheets/README.md). Leave empty to hide the form.
     */
    endpoint:
      "https://script.google.com/macros/s/AKfycbxhRNCC7iRKJ4LUjwizgL0Bejh1wkJqpO1bPOdzgBDP6mzf-khAc8tRLfrUuJD_-sjPyg/exec",
  },

  contact: {
    email: "ludotoujouchouette@gmail.com", // e.g. 'tournoi@ludotoujouchouette.ch' — leave empty to hide
  },
} as const;

export type DayKey = "ven" | "sam" | "dim";
export const DAY_ORDER: DayKey[] = ["ven", "sam", "dim"];

/** Sections of the left panel, in order. Each one is also an entry in the top menu (labels in ui.ts). */
export const SECTION_IDS = [
  "accueil",
  "infos",
  "programme",
  "tournois",
  "lieu",
  "exposants",
  "restauration",
  "inscription",
  "contact",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
