/**
 * WCD Archidex 2026 — Lead Capture Backend (Google Apps Script)
 *
 * SETUP: see docs/google-sheet-setup.md. Paste this whole file into
 * Extensions > Apps Script in your Google Sheet, then Deploy > New deployment
 * > Web app, Execute as: Me, Who has access: Anyone. Copy the /exec URL.
 */

var SHEET_NAME = 'Leads';

var HEADERS = [
  'Timestamp', 'Name', 'Company', 'Phone', 'Email', 'Location',
  'Sector', 'Role', 'Products Current', 'Products Keen',
  'Projects', 'Timeline', 'Urgency', 'Duplicate Phone', 'Source'
];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

// Save a new lead. Called by the booth form via POST (form-encoded to avoid CORS preflight).
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var p = e.parameter;
    var sh = getSheet_();

    // Duplicate check: same phone already in the sheet?
    var phone = String(p.phone || '').replace(/\D/g, '');
    var dup = 'NO';
    if (phone && sh.getLastRow() > 1) {
      var phones = sh.getRange(2, 4, sh.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < phones.length; i++) {
        if (String(phones[i][0]).replace(/\D/g, '') === phone) { dup = 'YES'; break; }
      }
    }

    sh.appendRow([
      new Date(), p.name || '', p.company || '', p.phone || '', p.email || '',
      p.location || '', p.sector || '', p.role || '',
      p.productsCurrent || '', p.productsKeen || '',
      p.projects || '', p.timeline || '', p.urgency || '', dup,
      p.source || 'booth'
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true, duplicate: dup }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Return all leads as JSON. Called by the dashboard via GET.
function doGet(e) {
  var sh = getSheet_();
  var rows = [];
  if (sh.getLastRow() > 1) {
    rows = sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues();
  }
  var out = rows.map(function (r) {
    return {
      timestamp: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      name: r[1], company: r[2], phone: r[3], email: r[4], location: r[5],
      sector: r[6], role: r[7], productsCurrent: r[8], productsKeen: r[9],
      projects: r[10], timeline: r[11], urgency: r[12], duplicate: r[13], source: r[14]
    };
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true, leads: out }))
    .setMimeType(ContentService.MimeType.JSON);
}
