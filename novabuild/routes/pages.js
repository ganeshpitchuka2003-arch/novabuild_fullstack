// routes/pages.js
// Renders the three main pages via Handlebars

const express = require('express');
const router = express.Router();
const { logPageView } = require('../db/database');

// Helper to get client IP
function getClientIp(req) {
  return (
    req.headers['x-forwarded-for']?.split(',')[0] ||
    req.socket?.remoteAddress ||
    'unknown'
  );
}

// ── HOME ────────────────────────────────────────────────────────────────
router.get('/', (req, res) => {
  logPageView('home', getClientIp(req), req.headers['user-agent']);
  res.render('home', {
    title: 'NovaBuild – Modern Solutions',
    page: 'home',
    description: 'Premium web experiences crafted with Bootstrap 5, Handlebars, and Vite.',
    features: [
      { icon: '⚡', title: 'Vite Build System',      text: 'Blazing-fast HMR and optimised production bundles with tree-shaking and code splitting.' },
      { icon: '🧩', title: 'Handlebars Templates',   text: 'Reusable .hbs partials for layout, navbar, and footer — DRY architecture from the start.' },
      { icon: '📱', title: 'Mobile-First Design',    text: "Every component is built responsive using Bootstrap 5's 12-column grid and utility classes." },
      { icon: '🎨', title: 'Custom Design System',   text: 'CSS variables, Syne + DM Sans typography, and a cohesive brand palette throughout.' },
      { icon: '♿', title: 'Accessible Markup',      text: 'Semantic HTML5 elements, ARIA attributes, and keyboard-navigable components for all users.' },
      { icon: '🚀', title: 'GitHub Pages Deploy',    text: 'Automated production builds deployed to GitHub Pages with a live, shareable URL.' }
    ],
    showcase: [
      { cls: 'showcase-card-0', emoji: '🏠', title: 'NovaBuild v1',       tags: 'Bootstrap 5 · SPA' },
      { cls: 'showcase-card-1', emoji: '📷', title: 'FaceTrack System',   tags: 'JS · Face API · LocalStorage' },
      { cls: 'showcase-card-2', emoji: '💒', title: 'Wedding Invitation', tags: 'HTML · CSS · Animations' }
    ],
    testimonials: [
      { initials: 'RK', name: 'Ravi Kumar',   role: 'Startup Founder, Hyderabad', text: 'Outstanding quality and very fast delivery. The final output exceeded all expectations.' },
      { initials: 'PS', name: 'Priya Sharma', role: 'Product Manager, Bengaluru',  text: 'Clean code, excellent documentation, and a genuinely responsive experience on every device.' },
      { initials: 'AM', name: 'Arjun Mehta',  role: 'Tech Lead, Chennai',          text: 'The Handlebars templating architecture makes the codebase so easy to maintain and extend.' }
    ]
  });
});

// ── ABOUT ───────────────────────────────────────────────────────────────
router.get('/about', (req, res) => {
  logPageView('about', getClientIp(req), req.headers['user-agent']);
  res.render('about', {
    title: 'About – NovaBuild',
    page: 'about',
    description: 'Learn more about Ganesh, a full-stack developer based in Hyderabad, India.',
    skills: [
      { name: 'HTML5 / CSS3',      pct: 92 },
      { name: 'JavaScript (ES6+)', pct: 88 },
      { name: 'Bootstrap 5',       pct: 90 },
      { name: 'Vite',              pct: 78 },
      { name: 'Handlebars',        pct: 82 },
      { name: 'Node.js / Express', pct: 75 }
    ],
    techBadges: [
      { icon: '⚡', name: 'Vite',       level: 'Advanced' },
      { icon: '🧩', name: 'Handlebars', level: 'Advanced' },
      { icon: '🎨', name: 'Bootstrap',  level: 'Expert' },
      { icon: '🟨', name: 'JavaScript', level: 'Advanced' },
      { icon: '🟢', name: 'Node.js',    level: 'Intermediate' },
      { icon: '🗃️', name: 'SQLite',     level: 'Intermediate' },
      { icon: '🐙', name: 'Git/GitHub', level: 'Advanced' },
      { icon: '🐍', name: 'Python',     level: 'Intermediate' }
    ],
    timeline: [
      { side: '', year: '2024',      title: 'Full-Stack Internship', org: 'Tech Company, Hyderabad',   desc: 'Built production-grade web apps with Vite, Handlebars, Bootstrap 5, and Node.js/Express backends.' },
      { side: 'right', year: '2023', title: 'Frontend Projects',     org: 'Freelance',                 desc: 'Developed FaceTrack Pro — a biometric attendance system using Face API and LocalStorage.' },
      { side: '', year: '2022',      title: 'B.Tech CSE',            org: 'University, Andhra Pradesh', desc: 'Computer Science & Engineering. Focused on web technologies, algorithms, and software design.' },
      { side: 'right', year: '2021', title: 'First Project',         org: 'Personal',                  desc: 'Built first fully responsive portfolio site with Bootstrap 4 and vanilla JavaScript.' }
    ],
    portfolio: [
      { emoji: '📷', bg: 'linear-gradient(135deg,#0f3460,#16213e)', title: 'FaceTrack Pro',      desc: 'Biometric face-recognition attendance system with multi-role login and live camera scanning.',   tags: ['JS', 'Face API', 'SQLite'],     liveUrl: '#', githubUrl: 'https://github.com/ganeshpitchuka2003-arch' },
      { emoji: '🌐', bg: 'linear-gradient(135deg,#1c1c2e,#16213e)', title: 'NovaBuild SPA',      desc: 'Professional portfolio SPA built with Bootstrap 5, Handlebars, Vite, and Express backend.',   tags: ['Express', 'HBS', 'Bootstrap'],  liveUrl: '#', githubUrl: 'https://github.com/ganeshpitchuka2003-arch' },
      { emoji: '💒', bg: 'linear-gradient(135deg,#1a0533,#330066)', title: 'Wedding Invitation', desc: 'Cinematic vertical wedding invitation with glitch animations, countdown timer, and photo embeds.', tags: ['HTML', 'CSS', 'Animation'], liveUrl: '#', githubUrl: 'https://github.com/ganeshpitchuka2003-arch' }
    ],
    values: [
      { icon: '⚡', title: 'Speed',        desc: 'Every millisecond matters. I build for performance first — fast load times, optimised assets.' },
      { icon: '🎯', title: 'Precision',    desc: 'Pixel-perfect layouts with clean, maintainable code that scales without technical debt.' },
      { icon: '♿', title: 'Accessibility', desc: 'Inclusive design as a baseline — semantic HTML, ARIA, and keyboard-navigable interfaces.' },
      { icon: '🔧', title: 'Reliability',  desc: 'Tested, documented, and deployable. Every project is built to last in production.' }
    ]
  });
});

// ── CONTACT ─────────────────────────────────────────────────────────────
router.get('/contact', (req, res) => {
  logPageView('contact', getClientIp(req), req.headers['user-agent']);
  res.render('contact', {
    title: 'Contact – NovaBuild',
    page: 'contact',
    description: 'Get in touch with Ganesh to start a project or collaboration.',
    faqs: [
      { q: 'What types of projects do you take on?',    a: 'I specialise in responsive web apps, portfolio sites, dashboards, and full-stack projects using Node.js, Express, Handlebars, and Bootstrap 5.' },
      { q: 'How long does a typical project take?',     a: 'A simple landing page takes 3–5 days. A full multi-page site with backend can range from 2–4 weeks depending on scope.' },
      { q: 'Do you work remotely?',                     a: 'Yes — fully remote worldwide. I use GitHub, Zoom, and Slack for collaboration. I\'m also available in-person in Hyderabad.' },
      { q: 'What is your preferred tech stack?',        a: 'Frontend: Vite + Handlebars + Bootstrap 5. Backend: Node.js + Express + SQLite/PostgreSQL. CI/CD: GitHub Actions + GitHub Pages.' },
      { q: 'Do you provide post-launch support?',       a: 'Absolutely. I offer a 30-day bug-fix period after every project delivery, plus optional ongoing maintenance plans.' }
    ]
  });
});

module.exports = router;
