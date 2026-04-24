// routes/api.js
// REST API endpoints – contact form, stats, admin

const express = require('express');
const router = express.Router();
const {
  saveContact,
  getAllContacts,
  getContactById,
  countContacts,
  getPageViewStats
} = require('../db/database');

// Helper: simple email validator
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Helper: get client IP
function getClientIp(req) {
  return (
    req.headers['x-forwarded-for']?.split(',')[0] ||
    req.socket?.remoteAddress ||
    'unknown'
  );
}

// ── POST /api/contact ────────────────────────────────────────────────────
// Save a contact form submission
router.post('/contact', (req, res) => {
  try {
    const { name, email, subject, budget, services, message } = req.body;

    // Validation
    const errors = {};
    if (!name || name.trim().length < 2)          errors.name    = 'Name must be at least 2 characters.';
    if (!email || !isValidEmail(email.trim()))     errors.email   = 'Please enter a valid email address.';
    if (!message || message.trim().length < 20)   errors.message = 'Message must be at least 20 characters.';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const result = saveContact({
      name:       name.trim(),
      email:      email.trim().toLowerCase(),
      subject:    subject?.trim() || 'General',
      budget:     budget?.trim()  || null,
      services:   services        || null,
      message:    message.trim(),
      ip_address: getClientIp(req)
    });

    console.log(`📩 New contact [ID: ${result.id}] from ${email.trim()}`);

    return res.status(201).json({
      success: true,
      message: "Thank you! I'll get back to you within 24 hours.",
      id: result.id
    });
  } catch (err) {
    console.error('Contact save error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
});

// ── GET /api/contacts ─────────────────────────────────────────────────────
// Admin: list all submissions
router.get('/contacts', (req, res) => {
  try {
    const contacts = getAllContacts();
    const total    = countContacts();
    res.json({ success: true, total, contacts });
  } catch (err) {
    console.error('Fetch contacts error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ── GET /api/contacts/:id ──────────────────────────────────────────────
router.get('/contacts/:id', (req, res) => {
  try {
    const contact = getContactById(Number(req.params.id));
    if (!contact) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, contact });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ── GET /api/stats ────────────────────────────────────────────────────────
router.get('/stats', (req, res) => {
  try {
    const totalContacts = countContacts();
    const pageViews     = getPageViewStats();
    res.json({ success: true, totalContacts, pageViews });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ── GET /api/health ───────────────────────────────────────────────────────
router.get('/health', (_req, res) => {
  res.json({
    success: true,
    status: 'OK',
    uptime: process.uptime().toFixed(2) + 's',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
