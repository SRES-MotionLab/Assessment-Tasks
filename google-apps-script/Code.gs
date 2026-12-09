/**
 * OPTIONAL live collection for the T-Level problem-solving activity.
 *
 * Each candidate device sends its results here (after Part 1, after each client
 * message reply, and at the end). They are stored as rows in this Google Sheet.
 * The assessor dashboard can then fetch the latest results for every candidate.
 *
 * Setup: see README.md, "Live collection (optional)".
 */

// CHANGE THIS to a long, random phrase. Assessors type it into the dashboard to read results.
const ASSESSOR_KEY = 'change-me-to-a-long-random-phrase';

const SHEET_NAME = 'Results';
const CHUNK = 45000; // Google Sheets cells hold up to 50,000 characters, so long results are split across cells

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents);
    const d = body && body.data;
    if (!d || d.app !== 'tlevel-problem-solving') return out_({ ok: false, error: 'Not a results payload' });

    const json = JSON.stringify(d);
    const chunks = [];
    for (let i = 0; i < json.length; i += CHUNK) chunks.push('~' + json.slice(i, i + CHUNK)); // "~" stops Sheets treating text as a formula

    const row = [new Date().toISOString(), String(body.session || ''), String(body.candidateId || ''),
                 String(body.kind || ''), String(d.stage || ''), String(chunks.length)].concat(chunks);

    const sh = sheet_();
    if (sh.getMaxColumns() < row.length) sh.insertColumnsAfter(sh.getMaxColumns(), row.length - sh.getMaxColumns());
    const r = sh.getLastRow() + 1;
    if (sh.getMaxRows() < r) sh.insertRowsAfter(sh.getMaxRows(), 50);
    const range = sh.getRange(r, 1, 1, row.length);
    range.setNumberFormat('@');   // keep everything as plain text (stops "C1" or dates being converted)
    range.setValues([row]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!p.key || p.key !== ASSESSOR_KEY) return out_({ ok: false, error: 'Wrong assessor key' });
  const wantSession = p.session || '';
  const vals = sheet_().getDataRange().getValues();
  const latest = {};
  for (let r = 1; r < vals.length; r++) {
    const row = vals[r];
    const session = String(row[1]), cid = String(row[2]);
    if (wantSession && session !== wantSession) continue;
    const n = Number(row[5]) || 0;
    const json = row.slice(6, 6 + n).map(c => String(c).replace(/^~/, '')).join('');
    try {
      latest[session + '|' + cid] = { candidateId: cid, session: session, kind: row[3], sentAt: row[0], data: JSON.parse(json) };
    } catch (err) { /* skip damaged rows */ }
  }
  return out_({ ok: true, records: Object.keys(latest).map(k => latest[k]) });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, 7).setValues([['received', 'session', 'candidate', 'kind', 'stage', 'parts', 'data…']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
