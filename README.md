# SEO Booster — Generative Engine Optimization (GEO) Platform

A standalone web app with all the premium features and functionality for AI search visibility.

## Features

- **GEO Checker** — Analyze any URL for AI search readiness (JSON-LD, schema.org, meta tags, machine readability)
- **AI Mentions Tracker** — Log when your brand is mentioned (or not) in ChatGPT, Claude, Gemini, Perplexity
- **Structured Data Generator** — Create JSON-LD for Organization, WebSite, Product, SoftwareApplication
- **AI Visibility Dashboard** — Track citations, extraction depth, competitor positioning, displacement actions
- **One-Pager** — Full premium copy and value proposition

## Quick Start

**Option 1 — Standalone (no server, works offline):**
```bash
npm install
npm run build:standalone
```
Then **double-click `dist-standalone/index.html`** — or run `RUN-STANDALONE.bat`. The app runs entirely in your browser. No server, no internet (after first load). GEO Checker uses "Paste HTML" mode: view page source → copy → paste.

**Option 2 — Dev server:**
```bash
npm install
npm run dev
```
Then open **http://localhost:5173** in your browser.

**Option 3 — Production build + serve:**
```bash
npm install
npm run start
```
Then open **http://localhost:3001** in your browser.

## Build for Production

```bash
npm run build
```
Output goes to `dist/`. Serve with any static host.

```bash
npm run build:standalone
```
Output: single `dist-standalone/index.html` file. Open directly in a browser — no dependencies.

## Deploy to GitHub + Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/seo-booster.git
git branch -M main
git push -u origin main
```

**Tip:** Use a repo name without spaces (e.g. `seo-booster`).

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repository
3. **Build settings** (usually auto-detected):
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**

### 3. What works on Vercel

| Feature | Status |
|---------|--------|
| Frontend (all pages) | ✅ |
| GEO Checker (URL mode) | ✅ via `/api/geo-check` |
| GEO Checker (Paste HTML) | ✅ works offline in browser |
| Content Generator | ✅ templates; AI if `OPENAI_API_KEY` set |
| Structured Data, Tracker, Dashboard | ✅ |

### 4. Optional: AI content generation

In Vercel → Project Settings → Environment Variables, add:
- `OPENAI_API_KEY` — your OpenAI API key

### Build failed on Vercel?

1. **View build logs** — Vercel → Deployments → failed build → View Build Logs
2. **Node version** — Set `NODE_VERSION=18` in Environment Variables if needed
3. **Root directory** — If the app is in a subfolder, set Root Directory in project settings
4. **Ensure latest code is pushed** — Vercel builds from your last commit

## Tech Stack

- React 18 + Vite
- React Router
- Recharts (dashboard)
- Express (API server for GEO Checker)
- node-html-parser (HTML analysis)
