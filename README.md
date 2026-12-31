# Gian Medina Palpa — Academic & Data Science Portfolio

Minimalist editorial portfolio showcasing academic publications and interactive public-sector / socio-environmental dashboards.

## Structure

- `index.html` — Editorial homepage with profile lead, specialty strip, and selected highlights
- `research.html` — Academic research ledger with structured methodology/DOI rows and one-click APA / BibTeX citation copy
- `data-code.html` — Interactive dashboard showcase linking directly to live Vercel deployments
- `contact.html` — Direct links (LinkedIn, GitHub, email)
- `data.js` — Single bilingual (`EN` / `ES`) content file for publications, dashboards, and contact info
- `styles.css` & `app.js` — Zero-dependency static styling and rendering
- `vercel.json` — Clean URL routing (`/research`, `/data-code`, `/contact`) on Vercel

## Preview Locally

Open `index.html` directly in any browser (Chrome, Edge, Firefox) — no build tools required.

## Updating Content

Edit `data.js` to:
1. Add your remaining 3 academic publications inside `publications: [...]`.
2. Add your email, ORCID, Google Scholar, or CTI Vitae URLs inside `profile`.
3. Set `showPrototypeNote: false` once all publications are added.

## Deploy to GitHub Pages (`https://gianmedinap.github.io/`)

1. On GitHub, create a **Public** repository named exactly `gianmedinap.github.io` (do not add a README or .gitignore).
2. In PowerShell inside this folder, run:

```powershell
git init
git add .
git commit -m "Initial academic and data science portfolio"
git branch -M main
git remote add origin https://github.com/gianmedinap/gianmedinap.github.io.git
git push -u origin main
```

3. Go to **Settings → Pages** on GitHub, ensure **Source** is `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Your site will be live at `https://gianmedinap.github.io/`.

## Alternative: Deploy via Vercel

1. Push this folder to any GitHub repository (public or private).
2. Import that repository in [Vercel](https://vercel.com/) (Framework Preset: **Other** / static site).
3. Every `git push` automatically updates your live portfolio URL.
