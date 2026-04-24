# 🚀 NovaBuild — Full-Stack Portfolio Website

A production-ready, full-stack portfolio website built with **Node.js**, **Express**, **Handlebars (HBS)**, **Bootstrap 5**, and **SQLite** — converted from the original single-file HTML into a properly structured server-rendered application.

---

## 📁 Project Structure

```
novabuild/
├── server.js                  ← Express app entry point
├── package.json               ← Dependencies & scripts
├── .env                       ← Environment variables (PORT, DB path)
├── .gitignore
│
├── db/
│   └── database.js            ← SQLite setup + query helpers
│
├── routes/
│   ├── pages.js               ← GET / /about /contact  (page rendering)
│   └── api.js                 ← POST/GET /api/contact  (REST API)
│
├── views/
│   ├── layouts/
│   │   └── main.hbs           ← Base HTML shell (head + body wrapper)
│   ├── partials/
│   │   ├── navbar.hbs         ← Sticky navbar with active-link logic
│   │   └── footer.hbs         ← Site footer with social links
│   ├── home.hbs               ← Home page template
│   ├── about.hbs              ← About page template
│   └── contact.hbs            ← Contact page + form
│
└── public/
    ├── css/
    │   └── style.css          ← Full design system (CSS variables + all components)
    └── js/
        └── main.js            ← Scroll, FAQ accordion, AJAX form submit, skill bars
```

---

## ⚙️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Runtime    | Node.js 18+                       |
| Framework  | Express 4                         |
| Templates  | express-handlebars (HBS)          |
| Database   | SQLite via better-sqlite3         |
| Frontend   | Bootstrap 5.3, Bootstrap Icons    |
| Fonts      | Syne + DM Sans (Google Fonts)     |
| Dev Tool   | nodemon                           |

---

## 🚦 Step-by-Step Setup Guide

### Step 1 — Prerequisites

Make sure you have these installed:

```bash
node --version   # must be v18 or higher
npm --version    # comes with Node
```

Download Node.js from → https://nodejs.org

---

### Step 2 — Clone or Download the Project

If using Git:
```bash
git clone https://github.com/YOUR_USERNAME/novabuild.git
cd novabuild
```

Or just place the project folder anywhere and open a terminal inside it.

---

### Step 3 — Install Dependencies

```bash
npm install
```

This installs:
- `express` — web server
- `express-handlebars` — template engine
- `better-sqlite3` — fast, synchronous SQLite
- `dotenv` — environment variable loader
- `nodemon` — auto-restarts on file changes (dev only)

---

### Step 4 — Configure Environment

The `.env` file is already included with defaults:

```
PORT=3000
NODE_ENV=development
DB_PATH=./db/novabuild.db
```

Change `PORT` if 3000 is occupied on your machine.

---

### Step 5 — Run the Server

**Development mode** (auto-restarts on save):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

You will see:
```
🚀 NovaBuild running at http://localhost:3000
   ENV : development
   DB  : ./db/novabuild.db

  Routes:
   GET  /              → Home page
   GET  /about         → About page
   GET  /contact       → Contact page
   POST /api/contact   → Submit contact form
   GET  /api/contacts  → All submissions (admin)
   GET  /api/stats     → Page view stats
   GET  /api/health    → Health check
```

---

### Step 6 — Open in Browser

Visit → **http://localhost:3000**

| URL               | Page            |
|-------------------|-----------------|
| `/`               | Home            |
| `/about`          | About           |
| `/contact`        | Contact         |
| `/api/health`     | Health check    |
| `/api/contacts`   | All submissions |
| `/api/stats`      | Page view stats |

---

## 🗃️ Database

The database is created automatically at first run at `./db/novabuild.db`.

### Tables

#### `contacts`
Stores every contact form submission.

| Column      | Type     | Description                          |
|-------------|----------|--------------------------------------|
| id          | INTEGER  | Primary key, auto-increment          |
| name        | TEXT     | Sender's full name                   |
| email       | TEXT     | Sender's email (lowercased)          |
| subject     | TEXT     | Dropdown subject (e.g. "Project")    |
| budget      | TEXT     | Optional budget range                |
| services    | TEXT     | Comma-separated selected services    |
| message     | TEXT     | The message body                     |
| ip_address  | TEXT     | Client IP (for spam filtering)       |
| created_at  | DATETIME | Auto timestamp                       |

#### `page_views`
Logs every page visit for analytics.

| Column      | Type     | Description       |
|-------------|----------|-------------------|
| id          | INTEGER  | Primary key       |
| page        | TEXT     | home/about/contact|
| ip_address  | TEXT     | Visitor IP        |
| user_agent  | TEXT     | Browser info      |
| visited_at  | DATETIME | Timestamp         |

### View data in terminal (optional)

```bash
# Install SQLite CLI if needed
sudo apt install sqlite3      # Linux
brew install sqlite3          # macOS

# Open database
sqlite3 db/novabuild.db

# List all contacts
SELECT * FROM contacts;

# Count submissions
SELECT COUNT(*) FROM contacts;

# View page stats
SELECT page, COUNT(*) FROM page_views GROUP BY page;

# Exit
.quit
```

---

## 🔌 API Reference

### `POST /api/contact`
Submit the contact form.

**Request body (JSON):**
```json
{
  "name":     "Ravi Kumar",
  "email":    "ravi@example.com",
  "subject":  "Project",
  "budget":   "₹25K–₹50K",
  "services": ["Frontend Dev", "Backend Dev"],
  "message":  "Hi, I need a full-stack portfolio site..."
}
```

**Success response (201):**
```json
{
  "success": true,
  "message": "Thank you! I'll get back to you within 24 hours.",
  "id": 1
}
```

**Validation error (400):**
```json
{
  "success": false,
  "errors": {
    "email": "Please enter a valid email address."
  }
}
```

---

### `GET /api/contacts`
Returns all submissions (for admin use).

```json
{
  "success": true,
  "total": 3,
  "contacts": [ { "id": 1, "name": "...", ... } ]
}
```

---

### `GET /api/contacts/:id`
Returns a single contact by ID.

---

### `GET /api/stats`
Returns total contacts + page view breakdown.

```json
{
  "success": true,
  "totalContacts": 5,
  "pageViews": [
    { "page": "home",    "views": 42 },
    { "page": "about",   "views": 18 },
    { "page": "contact", "views": 11 }
  ]
}
```

---

### `GET /api/health`
Simple uptime/health check.

```json
{
  "success": true,
  "status": "OK",
  "uptime": "125.43s",
  "timestamp": "2025-06-01T10:30:00.000Z"
}
```

---

## 🎨 Customisation Guide

### Change the colour palette
Edit the CSS variables at the top of `public/css/style.css`:

```css
:root {
  --ink:    #0a0a0f;   /* Dark backgrounds */
  --cream:  #f5f2eb;   /* Light backgrounds */
  --accent: #ff4d1c;   /* Primary highlight colour */
  --accent2:#1c6fff;   /* Secondary highlight colour */
  --mid:    #3a3a4a;   /* Body text on light */
  --soft:   #e8e4db;   /* Section backgrounds */
}
```

### Edit page content (no HTML editing needed)
All page data is in `routes/pages.js`. Change any text, array items, or objects there — the templates pick up changes automatically.

For example, to add a new feature card:
```js
// routes/pages.js → features array
{ icon: '🔒', title: 'Security First', text: 'Built-in CSRF protection and input sanitisation.' }
```

### Add a new page
1. Add a new route in `routes/pages.js`
2. Create `views/yourpage.hbs`
3. Add the nav link in `views/partials/navbar.hbs`

---

## 🚀 Deployment

### Option A — Deploy to Render (free tier)

1. Push code to GitHub
2. Go to https://render.com → New → Web Service
3. Connect your repo
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variable: `NODE_ENV=production`
7. Done — Render gives you a live URL

### Option B — Deploy to Railway

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

### Option C — VPS (Ubuntu)

```bash
# Install Node.js on server
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and start
git clone YOUR_REPO
cd novabuild
npm install --production
npm start

# Optional: use PM2 to keep it running
npm install -g pm2
pm2 start server.js --name novabuild
pm2 save
pm2 startup
```

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| `Error: Cannot find module 'better-sqlite3'` | Run `npm install` again |
| Port 3000 already in use | Change `PORT=3001` in `.env` |
| `SQLITE_CANTOPEN` error | Make sure `db/` folder exists |
| Styles not loading | Check that `public/css/style.css` exists |
| Form not submitting | Open DevTools → Network tab → check for errors |
| nodemon not found | Run `npm install` (it's in devDependencies) |

---

## 📄 License

MIT — free to use, modify, and deploy.

---

## 👤 Author

**Pitchuka Venkata Sai Ganesh**  
📍 Hyderabad, Telangana, India  
🐙 https://github.com/ganeshpitchuka2003-arch  
💼 https://www.linkedin.com/in/pitchuka-venkata-sai-ganesh
