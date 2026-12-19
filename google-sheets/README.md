# Registrations → Google Sheet

The form in the **Inscription** section of the home page posts to a small Google Apps Script
web app, which appends a row to a Google Sheet. No server, no API key in the website.

| File | What |
| --- | --- |
| `inscriptions.xlsx` | Spreadsheet template (tabs `Inscriptions` + `Tournois`) |
| `Code.gs` | Apps Script that receives the form and writes to the sheet |

## Setup (once, ~10 minutes)

1. **Upload the template.** In Google Drive: *New › File upload* → `inscriptions.xlsx`, then open it
   and *File › Save as Google Sheets*. Work in that Google Sheets copy (you can delete the .xlsx).
2. **Check the `Tournois` tab.** One row per tournament taking registrations. The `Slug` column
   must match the tournament folder name in `src/content/tournaments/` (e.g. `bloodbowl`).
   `Places` is the number of seats; once full, new registrations go to the waiting list.
   `E-mail organisateur` (column G, optional): the person in charge of that tournament gets an e-mail
   for every registration to it (several addresses: separate with commas). Replying to that e-mail
   writes straight to the participant.
3. **Add the script.** *Extensions › Apps Script*, replace the content of `Code.gs` with
   [`Code.gs`](./Code.gs), save. Settings at the top of the file:
   - `SEND_ACKNOWLEDGEMENT` (on by default): sends each participant an automatic confirmation,
     in French or English, saying their registration was received and that the person in charge of the
     tournament will contact them with more information (or that they're on the waiting list).
     Edit the wording in `ACK_TEXT`.
   - `SENDER_NAME` / `REPLY_TO`: the name shown as sender, and where replies go. The e-mail itself is
     sent from the Google account that deploys the script.
   - `NOTIFY_EMAIL`: optional, an address that receives a copy of every registration, all tournaments
     included (on top of the per-tournament `E-mail organisateur`).
4. **Deploy.** *Deploy › New deployment* → type **Web app**:
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**

   Click *Deploy*, authorise the script with your Google account (on the "Google hasn't verified this
   app" screen: *Advanced › Go to … (unsafe)* — it's your own script), then copy the **Web app URL**
   (`https://script.google.com/macros/s/…/exec`).
5. **Test it.** Open that URL in a browser: you should see JSON listing the tournaments and their seats.
6. **Plug it into the website.** Paste the URL in `src/data/event.ts`:

   ```ts
   registration: {
     endpoint: 'https://script.google.com/macros/s/…/exec',
   },
   ```

   Commit and push — Netlify rebuilds, the form appears, and each tournament page's
   *S'inscrire* button links to it with the tournament preselected.

## Day to day

- Each registration lands in `Inscriptions` with status **Confirmé**, or **Liste d'attente** when the
  tournament is full. `Tournois` shows confirmed / waiting / free seats live.
- To cancel someone, set their status to **Annulé**; to promote someone from the waiting list,
  set it to **Confirmé**. Only *Confirmé* rows count towards the seats.
- The seat counters on the website (hexes, tournament list, tournament pages) are read live from the
  sheet: `Places` from the `Tournois` tab and the number of *Confirmé* rows. Changes show up within a
  minute (the script caches the counts for 60 s; a new registration refreshes them immediately).
  `seats:` / `registered:` in each `fr.md` are only the fallback shown while the page loads, or if
  Google can't be reached — keep `seats:` in line with the sheet to avoid a visible jump.
- Gmail limits scripts to about 100 e-mails per day on a free account (1,500 on Google Workspace).
  If the limit is reached the registration is still saved, only the e-mail is skipped.
- Don't rename the tabs or reorder the `Inscriptions` columns: the script relies on them.

## Changing the script later

After editing the script in Apps Script, use *Deploy › Manage deployments › ✏️ Edit › Version: New
version › Deploy*. This keeps the same URL. (*New deployment* would create a new URL that you'd have
to paste into `event.ts` again.)

## Already using the sheet?

If your Google Sheet was created from an older template, add the header **E-mail organisateur** in
cell **G1** of the `Tournois` tab and fill in the addresses (e.g. `tournoijomini@gmail.com` on the
`bataille-empire` row), then update the script as above.
