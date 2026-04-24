// server.js
// NovaBuild – Express + express-handlebars server

require('dotenv').config();

const express     = require('express');
const { engine }  = require('express-handlebars');
const path        = require('path');

const pageRoutes  = require('./routes/pages');
const apiRoutes   = require('./routes/api');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Template Engine ─────────────────────────────────────────────────────
app.engine('hbs', engine({
  extname:        '.hbs',
  defaultLayout:  'main',
  layoutsDir:     path.join(__dirname, 'views/layouts'),
  partialsDir:    path.join(__dirname, 'views/partials'),
  helpers: {
    // {{eq a b}} – equality check in templates
    eq: (a, b) => a === b,
    // {{add a b}} – simple addition
    add: (a, b) => a + b,
    // {{json obj}} – dump JSON (useful for debugging)
    json: (obj) => JSON.stringify(obj, null, 2),
    // {{year}} – current year
    year: () => new Date().getFullYear()
  }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// ── Middleware ───────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ── Routes ───────────────────────────────────────────────────────────────
app.use('/',     pageRoutes);
app.use('/api',  apiRoutes);

// ── 404 ──────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('home', {
    title: '404 – NovaBuild',
    page: 'home',
    error404: true,
    features: [], showcase: [], testimonials: []
  });
});

// ── Error Handler ─────────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ── Start ─────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 NovaBuild running at http://localhost:${PORT}`);
  console.log(`   ENV : ${process.env.NODE_ENV || 'development'}`);
  console.log(`   DB  : ${process.env.DB_PATH   || './db/novabuild.db'}`);
  console.log('\n  Routes:');
  console.log('   GET  /              → Home page');
  console.log('   GET  /about         → About page');
  console.log('   GET  /contact       → Contact page');
  console.log('   POST /api/contact   → Submit contact form');
  console.log('   GET  /api/contacts  → All submissions (admin)');
  console.log('   GET  /api/stats     → Page view stats');
  console.log('   GET  /api/health    → Health check\n');
});

module.exports = app;
