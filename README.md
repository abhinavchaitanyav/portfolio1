# Batman — Developer Portfolio

A static, no-build-step portfolio (plain HTML/CSS/JS) designed as a "case file" —
projects presented as files, a live GitHub feed, dark/light mode, filtering,
scroll reveals, and a working contact form.

## 1. Before you deploy — 5 things to personalize

Open these files and swap the placeholders for your real info:

| What | Where |
|---|---|
| GitHub handle (for the live repo feed) | `js/script.js` → `GITHUB_USERNAME` |
| GitHub / LinkedIn links | `index.html` → search for `github.com/` and `linkedin.com/` |
| Project repo/live links | `index.html` → each `.case-links` block |
| Contact form endpoint | `index.html` → `<form ... action="https://formspree.io/f/yourFormId">` — create a free form at [formspree.io](https://formspree.io) and paste your form ID. Until you do, the form falls back to opening a pre-filled email instead. |
| Email address shown in Contact | `index.html` → `mailto:you@example.com` (appears twice) and `js/script.js` (same address) |
| Resume file | Drop your PDF at `assets/resume.pdf` (exact filename) — the download button already points there |
| Certifications | `index.html` → `#certifications` section — duplicate a `.cert-card` block per certificate and delete the placeholder card |

## 2. Run it locally

No build tools needed. Either:
- Double-click `index.html`, or
- From this folder: `python3 -m http.server 8000` → open `http://localhost:8000`

## 3. Deploy for free (pick one)

### GitHub Pages
1. Push this folder to a new GitHub repo (e.g. `your-username/portfolio`).
2. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / root.
3. Your site goes live at `https://your-username.github.io/portfolio/`.

### Netlify
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag this whole folder onto the page.
3. Netlify gives you a live URL instantly; add a custom domain for free under **Site settings**.

### Vercel
1. Push the folder to a GitHub repo.
2. [vercel.com/new](https://vercel.com/new) → import the repo → Framework Preset: **Other** → Deploy.

Any of the three satisfies the "successful deployment on a free hosting platform" requirement.

## 4. Feature checklist (mapped to the assignment brief)

- Responsive layout with sticky nav + mobile menu — ✅
- Profile / About / Skills / Projects / Education / Certifications / Contact sections — ✅
- Project cards with description, tech tags, and links — ✅
- GitHub & LinkedIn links — ✅ (update the URLs)
- Working contact form — ✅ (Formspree-ready, mailto fallback)
- Free hosting deploy — ✅ (see above)
- **Extras:** dark/light mode, scroll-reveal + hover animations, resume download, live GitHub API feed, interactive project filtering — all included

## 5. File structure

```
portfolio/
├── index.html
├── css/styles.css
├── js/script.js
├── assets/
│   └── resume.pdf   ← add this yourself
└── README.md
```
