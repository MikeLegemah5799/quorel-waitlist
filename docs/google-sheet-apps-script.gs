// Paste into Extensions → Apps Script on the target Google Sheet.
// Then: Project Settings → Script properties → add SECRET (same value as WAITLIST_SHEET_SECRET).
// Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.

const SHEET_NAME = "Waitlist";

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (_) { return out({ ok: false }); }
  if (body.secret !== props.getProperty("SECRET")) return out({ ok: false });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(["Consent given (UTC)", "Email", "Source", "Policy version"]);
    else if (sheet.getRange(1, 4).getValue() === "") sheet.getRange(1, 1, 1, 4).setValues([["Consent given (UTC)", "Email", "Source", "Policy version"]]);

    const email = String(body.email || "").toLowerCase();
    const emails = sheet.getLastRow() > 1
      ? sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues().flat()
      : [];
    if (!emails.includes(email)) {
      sheet.appendRow([String(body.consentAt || new Date().toISOString()), email, String(body.source || ""), String(body.policyVersion || "")]);
    }
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
