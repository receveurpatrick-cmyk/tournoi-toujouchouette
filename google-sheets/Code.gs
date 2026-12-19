/**
 * Tournament registrations → Google Sheet.
 *
 * Paste this file into Extensions › Apps Script of the registrations spreadsheet,
 * then deploy it as a web app (see google-sheets/README.md).
 *
 * The spreadsheet needs two tabs (the template inscriptions.xlsx already has them):
 *  - "Tournois":     Slug | Tournoi | Places | Confirmés | Liste d'attente | Places libres | E-mail organisateur
 *                    (one row per tournament with registration)
 *  - "Inscriptions": one row per registration, filled by this script.
 */

const SHEET_REGISTRATIONS = 'Inscriptions';
const SHEET_TOURNAMENTS = 'Tournois';

const STATUS_CONFIRMED = 'Confirmé';
const STATUS_WAITLIST = "Liste d'attente";

/** Optional: an address that receives an e-mail for every new registration, all tournaments (leave '' to disable). */
const NOTIFY_EMAIL = '';
/**
 * Per-tournament organisers: column G ("E-mail organisateur") of the "Tournois" tab. Each address there
 * receives an e-mail for every registration to that tournament (several addresses: separate with commas).
 */
const ORGANISER_EMAIL_COLUMN = 7;

/** Send the participant an automatic confirmation e-mail (texts in ACK_TEXT below). */
const SEND_ACKNOWLEDGEMENT = true;
/** Sender name shown in the participant's inbox (the address is the Google account that deployed the script). */
const SENDER_NAME = 'Ludothèque Toujouchouette';
/** Optional: where replies go, e.g. 'tournoi@ludotoujouchouette.ch' (leave '' to reply to the Google account). */
const REPLY_TO = '';

const ACK_TEXT = {
  fr: {
    subject: (t, waitlist) =>
      `${waitlist ? "Liste d'attente" : 'Inscription confirmée'} – ${t} · Week-end de tournois Toujouchouette`,
    greeting: name => `Bonjour ${name},`,
    received: t => `Nous avons bien reçu votre inscription au tournoi ${t}, merci !`,
    automatic: 'Ceci est une confirmation automatique de votre inscription.',
    next: "La personne responsable du tournoi vous contactera prochainement avec plus d'informations.",
    waitlist:
      "Le tournoi est actuellement complet : vous êtes sur la liste d'attente. La personne responsable du tournoi vous contactera si une place se libère.",
    summary: 'Récapitulatif :',
    colon: ' : ',
    labels: { tournament: 'Tournoi', name: 'Nom', club: 'Club / équipe', faction: 'Armée / faction' },
    questions: 'Une question ? Répondez simplement à cet e-mail.',
    signature: "À bientôt autour des tables !\nL'équipe de la Ludothèque Toujouchouette",
  },
  en: {
    subject: (t, waitlist) =>
      `${waitlist ? 'Waiting list' : 'Registration confirmed'} – ${t} · Toujouchouette Tournament Weekend`,
    greeting: name => `Hello ${name},`,
    received: t => `We have received your registration for the ${t} tournament, thank you!`,
    automatic: 'This is an automatic confirmation of your registration.',
    next: 'The person in charge of the tournament will get in touch with you soon with more information.',
    waitlist:
      'The tournament is currently full: you are on the waiting list. The person in charge of the tournament will get in touch if a seat becomes available.',
    summary: 'Summary:',
    colon: ': ',
    labels: { tournament: 'Tournament', name: 'Name', club: 'Club / team', faction: 'Army / faction' },
    questions: 'Any questions? Just reply to this e-mail.',
    signature: 'See you at the tables!\nThe Ludothèque Toujouchouette team',
  },
};

/** Form field name → column, in the order of the "Inscriptions" tab (after Date / Slug / Tournoi). */
const FIELDS = ['firstName', 'lastName', 'email', 'phone', 'club', 'faction', 'comment', 'lang'];
const REQUIRED = ['tournament', 'firstName', 'lastName', 'email'];
const MAX_LENGTH = 1000;

/** Called by the website form. */
function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot: bots fill every field, humans never see this one. Pretend it worked.
  if (p.website) return json({ ok: true, status: 'confirmed' });

  for (const key of REQUIRED) {
    if (!String(p[key] || '').trim()) return json({ ok: false, error: 'missing_field', field: key });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(p.email).trim())) {
    return json({ ok: false, error: 'invalid_email' });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let tournament, status;

  // Serialise concurrent submissions so two people can't take the last seat.
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    tournament = readTournaments(ss)[String(p.tournament).trim()];
    if (!tournament) return json({ ok: false, error: 'unknown_tournament' });

    const sheet = ss.getSheetByName(SHEET_REGISTRATIONS);
    const confirmed = countByStatus(sheet)[tournament.slug] || 0;
    status = confirmed < tournament.seats ? STATUS_CONFIRMED : STATUS_WAITLIST;

    sheet.appendRow([new Date(), tournament.slug, tournament.name, ...FIELDS.map(f => clean(p[f])), status]);
    CacheService.getScriptCache().remove(COUNTS_CACHE_KEY);
  } finally {
    lock.releaseLock();
  }

  // The registration is saved: a failing e-mail (quota, bad address…) must not report an error to the form.
  const waitlist = status === STATUS_WAITLIST;
  try {
    if (SEND_ACKNOWLEDGEMENT) sendAcknowledgement(p, tournament, waitlist);
  } catch (err) {
    console.error('Acknowledgement e-mail failed', err);
  }
  try {
    notifyOrganisers(p, tournament, status, ss.getUrl());
  } catch (err) {
    console.error('Organiser notification failed', err);
  }

  return json({ ok: true, status: waitlist ? 'waitlist' : 'confirmed' });
}

const NOTIFY_LABELS = {
  firstName: 'Prénom',
  lastName: 'Nom',
  email: 'E-mail',
  phone: 'Téléphone',
  club: 'Club / équipe',
  faction: 'Armée / faction',
  comment: 'Commentaire',
  lang: 'Langue',
};

/** "New registration" e-mail to NOTIFY_EMAIL and to the tournament's organiser(s). Replying answers the participant. */
function notifyOrganisers(p, tournament, status, sheetUrl) {
  const to = [NOTIFY_EMAIL, ...tournament.organisers]
    .map(a => String(a || '').trim().toLowerCase())
    .filter((a, i, all) => a && all.indexOf(a) === i);
  if (!to.length) return;

  const body = [
    `Nouvelle inscription au tournoi ${tournament.name} (${status}).`,
    '',
    ...FIELDS.map(f => `${NOTIFY_LABELS[f] || f} : ${String(p[f] || '').trim()}`),
    '',
    'Répondez à cet e-mail pour écrire directement au participant.',
    `Toutes les inscriptions : ${sheetUrl}`,
  ].join('\n');

  MailApp.sendEmail({
    to: to.join(','),
    subject: `[Inscription] ${tournament.name} – ${String(p.firstName).trim()} ${String(p.lastName).trim()} (${status})`,
    body,
    name: SENDER_NAME,
    replyTo: String(p.email).trim(),
  });
}

/** Automatic "registration received and confirmed" (or "on the waiting list") e-mail, in the language of the form. */
function sendAcknowledgement(p, tournament, waitlist) {
  const lang = p.lang === 'en' ? 'en' : 'fr';
  const firstName = String(p.firstName).trim();
  const text = ACK_TEXT[lang];
  const body = [
    text.greeting(firstName),
    '',
    text.received(tournament.name),
    waitlist ? null : text.automatic,
    waitlist ? text.waitlist : text.next,
    '',
    text.summary,
    `• ${text.labels.tournament}${text.colon}${tournament.name}`,
    `• ${text.labels.name}${text.colon}${firstName} ${String(p.lastName).trim()}`,
    p.club ? `• ${text.labels.club}${text.colon}${p.club}` : null,
    p.faction ? `• ${text.labels.faction}${text.colon}${p.faction}` : null,
    '',
    text.questions,
    '',
    text.signature,
  ]
    .filter(line => line !== null)
    .join('\n');

  MailApp.sendEmail({
    to: String(p.email).trim(),
    subject: text.subject(tournament.name, waitlist),
    body,
    name: SENDER_NAME,
    replyTo: REPLY_TO || undefined,
  });
}

/**
 * Live seat counts for the website (and a handy check: open the web-app URL in a browser).
 * Cached for a minute so busy pages stay fast; manual edits in the sheet show up within that minute.
 */
const COUNTS_CACHE_KEY = 'counts';
const COUNTS_CACHE_SECONDS = 60;

function doGet() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get(COUNTS_CACHE_KEY);
  if (cached) return ContentService.createTextOutput(cached).setMimeType(ContentService.MimeType.JSON);

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const counts = countByStatus(ss.getSheetByName(SHEET_REGISTRATIONS));
  const out = {};
  for (const t of Object.values(readTournaments(ss))) {
    out[t.slug] = { name: t.name, seats: t.seats, confirmed: counts[t.slug] || 0 };
  }
  const body = JSON.stringify({ ok: true, tournaments: out });
  cache.put(COUNTS_CACHE_KEY, body, COUNTS_CACHE_SECONDS);
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

/** { slug: { slug, name, seats, organisers } } from the "Tournois" tab. */
function readTournaments(ss) {
  const rows = ss.getSheetByName(SHEET_TOURNAMENTS).getDataRange().getValues().slice(1);
  const out = {};
  for (const row of rows) {
    const [slug, name, seats] = row;
    const s = String(slug).trim();
    if (!s) continue;
    const organisers = String(row[ORGANISER_EMAIL_COLUMN - 1] || '')
      .split(/[,;\s]+/)
      .filter(a => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a));
    out[s] = { slug: s, name: String(name || s), seats: Number(seats) || 0, organisers };
  }
  return out;
}

/** Number of confirmed registrations per tournament slug. */
function countByStatus(sheet) {
  const last = sheet.getLastRow();
  if (last < 2) return {};
  const statusCol = 3 + FIELDS.length + 1; // Date, Slug, Tournoi, …fields, Statut
  const slugs = sheet.getRange(2, 2, last - 1, 1).getValues();
  const statuses = sheet.getRange(2, statusCol, last - 1, 1).getValues();
  const out = {};
  slugs.forEach(([slug], i) => {
    if (statuses[i][0] === STATUS_CONFIRMED) out[slug] = (out[slug] || 0) + 1;
  });
  return out;
}

/** Trim, cap the length and stop values like "=HYPERLINK(…)" or "+41…" being read as formulas. */
function clean(value) {
  const s = String(value == null ? '' : value).trim().slice(0, MAX_LENGTH);
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
