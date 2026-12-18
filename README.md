# EPOCH — Nishant Kumar's portfolio

A responsive personal portfolio with a dark technical look. It uses plain HTML, CSS and JavaScript. It has no dependencies and no tracking.

The live site is **https://nishant-portfolio-indol.vercel.app/**.

The site is in the GitHub repo `GrowlingBear01/epoch-portfolio`. Every push to `main` deploys the site with Vercel by itself.

## Update your resume

The site serves the file `resume.pdf` at `/resume.pdf`.

- **Use your own PDF (easiest):** on GitHub, open `resume.pdf`, choose "Upload files" or "Edit", and upload your new PDF with the same name `resume.pdf`. Commit the change. Vercel deploys it in about a minute.
- **Edit the text and rebuild:** change the text in `scripts/make_resume.py`, run `pip install reportlab` once, then run `python scripts/make_resume.py` to write a new `resume.pdf`, and push the change.

## Backup versions

The earlier light editorial version (old look and old text) is saved in `backup/editorial/` (in the local workspace, not in the GitHub repo). To switch back, copy its files over the live ones:

```bash
cp -r backup/editorial/* .
```

To move back to the technical text only, copy `backup/content-editorial.js` over `content.js`.

## Look

The site uses a dark technical theme: mono headings, a blueprint grid, sharp corners, spec-sheet cards and a terminal-style hero poster. Edit colours and fonts in the `:root` block at the top of `styles.css`.

## Run it locally

```bash
npm start
```

Then open `http://localhost:3000`.

You can also use Python:

```bash
python3 -m http.server 3000
```

## Edit the content

Open `content.js`. All words, links and project details are in that one file.

1. Edit the `person` block at the top. The name, role, city, availability, email and phone flow into the page title, hero, facts, contact details and footer through `{{name}}`, `{{role}}`, `{{city}}`, `{{availability}}`, `{{email}}` and `{{phone}}` tokens.
2. Edit `projects` to change the three main case studies. Each project has a `badge`, `type`, `focus`, `stage`, `summary`, `image`, `tags`, `links` and `details`.
3. Edit `work.more` to change the extra GitHub project links.
4. Edit `contact.links` to change the GitHub, LinkedIn and resume links.
5. Change `site.brand` if you want a different studio name than `EPOCH`.
6. Change colours and fonts in the `:root` block at the top of `styles.css`.

## Project visuals

The artwork is original SVG made for this portfolio. Replace these files when you have your own screenshots:

- `assets/hero-poster.svg`
- `assets/project-cropsafe.svg`
- `assets/project-matty.svg`
- `assets/project-sahayak.svg`
- `assets/favicon.svg`

If you use a different file name or image format, update the `image` and `imageAlt` fields in `content.js`.

## What works

- Project cards open a detail view with a shareable link such as `#/work/cropsafe-advisor`.
- The detail view supports the close button, Escape, backdrop click, previous/next buttons, project links and browser back/forward.
- The contact form opens a draft in the visitor's email app. It does not send data to a server.
- The copy button copies the email address.
- The layout adapts to desktop, tablet, and mobile screens.

## Facts to double-check

The CV and portfolio site had two small conflicts. The site currently uses:

- **CropSafe accuracy:** `90.74%` from the portfolio site. The CV and resume say `99.74%`. Edit those values in `content.js` and `scripts/make_resume.py` if needed.
- **CGPA:** `7.56 / 10.0` from the CV. The portfolio site says `7.44`.

## How the deploy works

`vercel.json` runs `node vercel-build.mjs`, which copies `index.html`, `styles.css`, `content.js`, `resume.pdf` and `assets/` into `dist/`. Only those files are public.

## Privacy and links

The page loads no external assets, fonts or trackers. Links to GitHub, LinkedIn, live demo and resume open in a new tab only when a visitor clicks them. The contact form only opens a `mailto:` draft.
