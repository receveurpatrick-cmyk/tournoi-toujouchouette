import type { DayKey, SectionId } from '../data/event';

export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

type Dict = {
  htmlLang: string;
  langName: string;
  organizer: string;
  organizerShort: string;
  eventName: string;
  startLabel: string;
  startTime: string;
  endLabel: string;
  endTime: string;
  days: Record<DayKey, { short: string; long: string; date: string }>;
  sections: Record<SectionId, string>;
  nav: { menu: string; sections: string; home: string; language: string };
  seats: {
    openAccess: (n: number) => string;
    free: (free: number, total: number) => string;
    full: string;
    openShort: string;
  };
  price: {
    label: string;
    amount: (chf: number) => string;
    free: string;
    onSite: string;
    freeDetail: string;
  };
  comingSoon: string;
  home: {
    eyebrow: string;
    intro: string;
    factWhen: string;
    factWhenDetail: string;
    factWhere: string;
    factWhereDetail: string;
    factTournaments: string;
    factTournamentsTitle: (n: number) => string;
    factTournamentsDetail: (n: number) => string;
    infosTitle: string;
    infoOpening: string;
    infoClosing: string;
    infoPlace: string;
    infoOnSite: string;
    infoOnSiteValue: string;
    programmeTitle: string;
    programmeNote: string;
    hoursFrom: (t: string) => string;
    hoursUntil: (t: string) => string;
    hoursAllDay: string;
    tournamentsTitle: string;
    tournamentsNote: string;
    placeTitle: string;
    placeText: string;
    mapTitle: string;
    openMaps: string;
    exhibitorsEyebrow: string;
    exhibitorsTitle: string;
    exhibitorsText: string;
    exhibitorsTbd: string;
    foodTitle: string;
    foodText: string;
    foodTbd: string;
    registrationTitle: string;
    registrationText: string;
    registrationTbd: string;
    contactTitle: string;
    contactText: string;
    contactTbd: string;
    description: string;
  };
  tournament: {
    allTournaments: string;
    tournament: string;
    openArea: string;
    dates: string;
    seats: string;
    seatsFree: (n: number) => string;
    seatsApprox: (n: number) => string;
    seatsTotal: (n: number) => string;
    register: string;
    registerTitle: string;
    registerCta: (title: string) => string;
    close: string;
    prev: string;
    next: string;
    others: string;
    notTranslated: string;
    description: (title: string, days: string) => string;
  };
  form: {
    tournament: string;
    choose: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    club: string;
    faction: string;
    comment: string;
    consent: string;
    submit: string;
    sending: string;
    /** `{tournament}` is replaced with the tournament name. */
    confirmed: string;
    waitlist: string;
    error: string;
  };
  mapLabel: string;
};

export const ui: Record<Lang, Dict> = {
  fr: {
    htmlLang: 'fr',
    langName: 'Français',
    organizer: 'Ludothèque Toujouchouette',
    organizerShort: 'Toujouchouette',
    eventName: 'Week-end jeux & tournois',
    startLabel: 'Vendredi 30 avril',
    startTime: '17h00',
    endLabel: 'Dimanche 2 mai',
    endTime: '16h00',
    days: {
      ven: { short: 'Ven', long: 'Vendredi', date: 'Vendredi 30 avril' },
      sam: { short: 'Sam', long: 'Samedi', date: 'Samedi 1er mai' },
      dim: { short: 'Dim', long: 'Dimanche', date: 'Dimanche 2 mai' },
    },
    sections: {
      accueil: 'Accueil',
      infos: 'Infos',
      programme: 'Programme',
      tournois: 'Tournois',
      lieu: 'Lieu',
      exposants: 'Exposants',
      restauration: 'Restauration',
      inscription: 'Inscription',
      contact: 'Contact',
    },
    nav: { menu: 'Menu', sections: 'Sections', home: "Retour à l'accueil", language: 'Langue' },
    seats: {
      openAccess: n => `Accès libre · ${n} places`,
      free: (f, t) => `${f} / ${t} places libres`,
      full: 'Complet',
      openShort: 'Accès libre',
    },
    price: {
      label: 'Prix',
      amount: n => `${n} CHF`,
      free: 'Gratuit',
      onSite: 'À régler sur place · modalités à venir',
      freeDetail: "Aucun frais d'entrée",
    },
    comingSoon: 'Bientôt disponible',
    home: {
      eyebrow: 'La Ludothèque Toujouchouette présente',
      intro:
        'Trois jours de jeu à Préverenges, au bord du Léman : tournois de figurines et de jeux de plateau, puzzles, exposants et un grand espace de jeux de société en accès libre.',
      factWhen: 'Quand',
      factWhenDetail: 'De 17h00 le vendredi à 16h00 le dimanche',
      factWhere: 'Où',
      factWhereDetail: 'à deux pas de la plage',
      factTournaments: 'Tournois',
      factTournamentsTitle: n => `${n} jeux à l'affiche`,
      factTournamentsDetail: n => `${n} places en tournoi + accès libre`,
      infosTitle: 'Le week-end en bref',
      infoOpening: 'Ouverture',
      infoClosing: 'Clôture',
      infoPlace: 'Lieu',
      infoOnSite: 'Sur place',
      infoOnSiteValue: 'Tournois, exposants, animations, restauration',
      programmeTitle: 'Jour par jour',
      programmeNote: 'Les horaires détaillés de chaque tournoi seront publiés sur leur page respective.',
      hoursFrom: t => `Dès ${t}`,
      hoursUntil: t => `Jusqu'à ${t}`,
      hoursAllDay: 'Toute la journée',
      tournamentsTitle: 'Choisissez votre champ de bataille',
      tournamentsNote: 'Cliquez sur un hexagone de la carte ou sur un tournoi ci-dessous pour découvrir son règlement.',
      placeTitle: 'Préverenges, les pieds dans le Léman',
      placeText:
        "La salle se trouve à quelques minutes à pied de la plage de Préverenges, l'une des plus appréciées de la région. Si la météo le permet, profitez d'une pause entre deux parties pour aller tremper les pieds dans le lac !",
      mapTitle: 'Carte',
      openMaps: 'Ouvrir dans Google Maps',
      exhibitorsEyebrow: 'Exposants & animations',
      exhibitorsTitle: 'Boutiques et activités annexes',
      exhibitorsText:
        'Des exposants (boutiques de jeux, figurines, accessoires…) seront présents tout le week-end, ainsi que des animations annexes pour toutes et tous.',
      exhibitorsTbd: 'Liste des exposants et des animations à venir.',
      foodTitle: 'Manger et boire sur place',
      foodText: "Une restauration sera proposée sur place pendant toute la durée de l'événement.",
      foodTbd: 'Menu, horaires et tarifs à venir.',
      registrationTitle: 'Réservez votre place',
      registrationText:
        "Les places sont limitées pour chaque tournoi. Le nombre de places libres est affiché sur chaque hexagone de la carte. L'espace jeux de société est en accès libre.",
      registrationTbd: 'Ouverture des inscriptions bientôt.',
      contactTitle: 'Une question ?',
      contactText: "L'événement est organisé par la",
      contactTbd: 'Adresse de contact à venir.',
      description:
        'Week-end jeux & tournois organisé par la Ludothèque Toujouchouette à Préverenges, du vendredi 30 avril au dimanche 2 mai 2027.',
    },
    tournament: {
      allTournaments: 'Tous les tournois',
      tournament: 'Tournoi',
      openArea: 'Espace libre',
      dates: 'Dates',
      seats: 'Places',
      seatsFree: n => `${n} places libres`,
      seatsApprox: n => `Environ ${n} places de jeu`,
      seatsTotal: n => `Sur ${n} places au total`,
      register: "S'inscrire",
      registerTitle: 'Inscription au tournoi',
      registerCta: title => `Envie de participer au tournoi ${title} ?`,
      close: 'Fermer',
      prev: '← Précédent',
      next: 'Suivant →',
      others: 'Autres tournois',
      notTranslated: '',
      description: (title, days) => `Tournoi ${title} — ${days} — Week-end jeux & tournois 2027 à Préverenges.`,
    },
    form: {
      tournament: 'Tournoi',
      choose: 'Choisissez un tournoi…',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone',
      club: 'Club / équipe',
      faction: 'Armée / faction / équipe jouée',
      comment: 'Commentaire',
      consent:
        "J'accepte que mes données soient utilisées par la Ludothèque Toujouchouette pour l'organisation du tournoi.",
      submit: "S'inscrire",
      sending: 'Envoi en cours…',
      confirmed: 'Merci ! Votre inscription au tournoi {tournament} est enregistrée.',
      waitlist:
        "Le tournoi {tournament} est complet : vous êtes inscrit·e sur la liste d'attente, nous vous contacterons si une place se libère.",
      error: "Oups, l'inscription n'a pas pu être envoyée. Réessayez dans un instant ou contactez-nous.",
    },
    mapLabel: 'Tournois du week-end',
  },

  en: {
    htmlLang: 'en',
    langName: 'English',
    organizer: 'Ludothèque Toujouchouette',
    organizerShort: 'Toujouchouette',
    eventName: 'Games & Tournament Weekend',
    startLabel: 'Friday 30 April',
    startTime: '5 pm',
    endLabel: 'Sunday 2 May',
    endTime: '4 pm',
    days: {
      ven: { short: 'Fri', long: 'Friday', date: 'Friday 30 April' },
      sam: { short: 'Sat', long: 'Saturday', date: 'Saturday 1 May' },
      dim: { short: 'Sun', long: 'Sunday', date: 'Sunday 2 May' },
    },
    sections: {
      accueil: 'Home',
      infos: 'Info',
      programme: 'Schedule',
      tournois: 'Tournaments',
      lieu: 'Venue',
      exposants: 'Exhibitors',
      restauration: 'Food',
      inscription: 'Registration',
      contact: 'Contact',
    },
    nav: { menu: 'Menu', sections: 'Sections', home: 'Back to home', language: 'Language' },
    seats: {
      openAccess: n => `Free access · ${n} seats`,
      free: (f, t) => `${f} / ${t} seats left`,
      full: 'Full',
      openShort: 'Free access',
    },
    price: {
      label: 'Price',
      amount: n => `CHF ${n}`,
      free: 'Free',
      onSite: 'Paid on site · payment details to follow',
      freeDetail: 'No entry fee',
    },
    comingSoon: 'Coming soon',
    home: {
      eyebrow: 'Ludothèque Toujouchouette presents',
      intro:
        'Three days of gaming in Préverenges, on the shores of Lake Geneva: miniature and board game tournaments, puzzles, exhibitors and a large free-access board game area.',
      factWhen: 'When',
      factWhenDetail: 'From 5 pm on Friday to 4 pm on Sunday',
      factWhere: 'Where',
      factWhereDetail: 'a stone’s throw from the beach',
      factTournaments: 'Tournaments',
      factTournamentsTitle: n => `${n} games on the bill`,
      factTournamentsDetail: n => `${n} tournament seats + free access`,
      infosTitle: 'The weekend at a glance',
      infoOpening: 'Opening',
      infoClosing: 'Closing',
      infoPlace: 'Venue',
      infoOnSite: 'On site',
      infoOnSiteValue: 'Tournaments, exhibitors, activities, food',
      programmeTitle: 'Day by day',
      programmeNote: 'The detailed schedule of each tournament will be published on its own page.',
      hoursFrom: t => `From ${t}`,
      hoursUntil: t => `Until ${t}`,
      hoursAllDay: 'All day',
      tournamentsTitle: 'Choose your battlefield',
      tournamentsNote: 'Click a hexagon on the map or a tournament below to see its rules.',
      placeTitle: 'Préverenges, by the lake',
      placeText:
        'The venue is a few minutes’ walk from Préverenges beach, one of the most popular in the region. If the weather allows, take a break between two games and dip your toes in the lake!',
      mapTitle: 'Map',
      openMaps: 'Open in Google Maps',
      exhibitorsEyebrow: 'Exhibitors & activities',
      exhibitorsTitle: 'Shops and side activities',
      exhibitorsText:
        'Exhibitors (game shops, miniatures, accessories…) will be there all weekend, along with side activities for everyone.',
      exhibitorsTbd: 'List of exhibitors and activities coming soon.',
      foodTitle: 'Food and drinks on site',
      foodText: 'Food will be available on site throughout the event.',
      foodTbd: 'Menu, hours and prices coming soon.',
      registrationTitle: 'Book your seat',
      registrationText:
        'Seats are limited for each tournament. The number of seats left is shown on each hexagon of the map. The board game area is free access.',
      registrationTbd: 'Registration opens soon.',
      contactTitle: 'Any questions?',
      contactText: 'The event is organised by the',
      contactTbd: 'Contact address coming soon.',
      description:
        'Games and tournament weekend organised by the Ludothèque Toujouchouette in Préverenges, Switzerland, from Friday 30 April to Sunday 2 May 2027.',
    },
    tournament: {
      allTournaments: 'All tournaments',
      tournament: 'Tournament',
      openArea: 'Open area',
      dates: 'Dates',
      seats: 'Seats',
      seatsFree: n => `${n} seats left`,
      seatsApprox: n => `About ${n} play seats`,
      seatsTotal: n => `Out of ${n} seats in total`,
      register: 'Register',
      registerTitle: 'Tournament registration',
      registerCta: title => `Want to play in the ${title} tournament?`,
      close: 'Close',
      prev: '← Previous',
      next: 'Next →',
      others: 'Other tournaments',
      notTranslated: 'This page is not yet available in English — showing the French version.',
      description: (title, days) => `${title} tournament — ${days} — Games & Tournament Weekend 2027 in Préverenges.`,
    },
    form: {
      tournament: 'Tournament',
      choose: 'Choose a tournament…',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'E-mail',
      phone: 'Phone',
      club: 'Club / team',
      faction: 'Army / faction / team played',
      comment: 'Comment',
      consent: 'I agree that the Ludothèque Toujouchouette uses my data to organise the tournament.',
      submit: 'Register',
      sending: 'Sending…',
      confirmed: 'Thank you! Your registration for {tournament} has been recorded.',
      waitlist:
        '{tournament} is full: you are on the waiting list, we will get in touch if a seat becomes available.',
      error: 'Oops, your registration could not be sent. Please try again in a moment or contact us.',
    },
    mapLabel: 'Tournaments of the weekend',
  },
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path}`;

/** Localised routes. French is the default language and has no prefix. */
export const routes = {
  home: (lang: Lang) => url(lang === 'fr' ? '/' : '/en/'),
  tournament: (lang: Lang, slug: string) => url(lang === 'fr' ? `/tournois/${slug}/` : `/en/tournaments/${slug}/`),
};
