# John Fawzy — Portfolio

A static, no-build portfolio site (plain HTML/CSS/JS) — deploys to Vercel with zero configuration.

## Deploy to Vercel

**Option A — Vercel dashboard (no terminal needed)**
1. Go to vercel.com → **Add New… → Project**.
2. Choose **"Deploy without Git"** / drag-and-drop, and upload this whole folder.
3. Framework preset: **Other** (static). Leave build command empty.
4. Click **Deploy**. Done in under a minute.

**Option B — CLI**
```bash
npm i -g vercel
cd portfolio
vercel        # first deploy (preview)
vercel --prod # promote to your production URL
```

**Option C — GitHub**
1. Push this folder to a new GitHub repo.
2. In Vercel: **Add New… → Project → Import** that repo.
3. Framework preset **Other**, no build command. Deploy.

## Updating the CV
Replace `assets/John_Fawzy_CV.pdf` with a new export (keep the same filename), or update the
`href`/`download` attributes in `index.html` if you rename it.

## Wiring the contact button to a form instead of email (optional)
Right now "Contact me" opens the visitor's email client via a `mailto:` link — this needs no backend
and works the moment the site is live. If you'd rather have an in-page form, the simplest no-backend
option is a service like Formspree or Web3Forms: create a free endpoint there, then swap the
`.hero__actions` button in the `#contact` section for a small `<form>` posting to that endpoint.

## Design notes
The visual language is built from the subject's own world — schematics and datasheets — rather than
a generic developer-portfolio template:

- **Signal rail** (left edge, desktop): a copper trace with an amber pulse that tracks scroll position,
  echoing UART/data-line transmission — a nod to the "Communications" half of the degree.
- **Spec sheet** in the hero: GPA, rank, and project count laid out like a component datasheet, so a
  recruiter gets the load-bearing facts in the first five seconds (this is the part of the psychology
  brief about attention and skimming — people scan before they read).
- **Component cards** for projects: hardware lists rendered as pin rows, reinforcing the embedded-systems
  identity instead of a generic card grid.
- **Contrast and hierarchy**: a single warm accent (amber) is reserved for actions and the active state,
  so the eye always knows what's clickable — everything else stays quiet on a dark graphite base for
  long, comfortable reading.
- **Motion**: sections fade in once, on first scroll into view; `prefers-reduced-motion` disables all of
  it for visitors who've asked for that.
- **Compatibility**: single-column, thumb-friendly on mobile; the signal rail hides below 900px so it
  never competes with content on small screens; visible focus states for keyboard navigation.

## File structure
```
portfolio/
├── index.html
├── styles.css
├── script.js
├── vercel.json
├── assets/
│   └── John_Fawzy_CV.pdf
└── README.md
```
