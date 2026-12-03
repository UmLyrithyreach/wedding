/**
 * OPTIONAL: RSVP backend (only if you decide to collect RSVPs)
 *
 * 1. Create a new Google Sheet. Put these headers in row 1:
 *    Time | Name | Attend | Count | Message | Guest link name
 * 2. In the Sheet: Extensions → Apps Script. Delete what's there, paste this file, Save.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    → Deploy → copy the Web app URL (starts with https://script.google.com/...)
 * 4. Paste that URL into rsvpUrl in app.js. The RSVP section appears automatically.
 */
function doPost(e) {
  const p = (e && e.parameter) || {};
  const clean = (v, max) => String(v || "").replace(/^[=+\-@]/, "'").slice(0, max); // stops formula injection in the Sheet
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.appendRow([
    new Date(),
    clean(p.name, 100),
    p.attend === "no" ? "No" : "Yes",
    Math.min(Math.max(parseInt(p.count, 10) || 1, 1), 20),
    clean(p.message, 500),
    clean(p.guestLink, 100),
  ]);
  return ContentService.createTextOutput("ok");
}
