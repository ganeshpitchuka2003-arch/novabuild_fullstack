// db/database.js
// Pure-JS JSON file database — no native compilation needed
// Works on Windows, macOS, Linux without any build tools

const fs   = require('fs');
const path = require('path');

const DB_DIR  = path.join(__dirname);
const CONTACTS_FILE    = path.join(DB_DIR, 'contacts.json');
const PAGE_VIEWS_FILE  = path.join(DB_DIR, 'page_views.json');

// ── Ensure db dir and JSON files exist ──────────────────────────────────
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

function initFile(filepath, defaultValue) {
  if (!fs.existsSync(filepath)) {
    fs.writeFileSync(filepath, JSON.stringify(defaultValue, null, 2));
  }
}
initFile(CONTACTS_FILE,   { nextId: 1, records: [] });
initFile(PAGE_VIEWS_FILE, { nextId: 1, records: [] });

console.log('✅ JSON database ready at:', DB_DIR);

// ── Low-level read/write ──────────────────────────────────────────────
function readDB(filepath) {
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return { nextId: 1, records: [] };
  }
}

function writeDB(filepath, data) {
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

// ── Public API ────────────────────────────────────────────────────────

/**
 * Save a new contact form submission
 */
function saveContact(data) {
  const db     = readDB(CONTACTS_FILE);
  const record = {
    id:         db.nextId++,
    name:       data.name       || '',
    email:      data.email      || '',
    subject:    data.subject    || 'General',
    budget:     data.budget     || null,
    services:   Array.isArray(data.services)
                  ? data.services.join(', ')
                  : (data.services || null),
    message:    data.message    || '',
    ip_address: data.ip_address || null,
    created_at: new Date().toISOString()
  };
  db.records.unshift(record); // newest first
  writeDB(CONTACTS_FILE, db);
  return { id: record.id, changes: 1 };
}

/** Get all contacts (newest first) */
function getAllContacts() {
  return readDB(CONTACTS_FILE).records;
}

/** Get single contact by id */
function getContactById(id) {
  return readDB(CONTACTS_FILE).records.find(r => r.id === Number(id)) || null;
}

/** Count total submissions */
function countContacts() {
  return readDB(CONTACTS_FILE).records.length;
}

/** Log a page view */
function logPageView(page, ip_address, user_agent) {
  const db = readDB(PAGE_VIEWS_FILE);
  db.records.push({
    id:         db.nextId++,
    page,
    ip_address: ip_address || null,
    user_agent: user_agent || null,
    visited_at: new Date().toISOString()
  });
  writeDB(PAGE_VIEWS_FILE, db);
}

/** Get page view stats grouped by page */
function getPageViewStats() {
  const records = readDB(PAGE_VIEWS_FILE).records;
  const counts  = {};
  records.forEach(r => { counts[r.page] = (counts[r.page] || 0) + 1; });
  return Object.entries(counts)
    .map(([page, views]) => ({ page, views }))
    .sort((a, b) => b.views - a.views);
}

module.exports = {
  saveContact,
  getAllContacts,
  getContactById,
  countContacts,
  logPageView,
  getPageViewStats
};
