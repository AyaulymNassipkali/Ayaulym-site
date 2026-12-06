# Ayaulym Nassipkali: personal website

Trilingual (Kazakh, Russian, English) personal website for KBTU Software Engineering, TSIS #01.
Static site: HTML, CSS and JavaScript only. No frameworks, no build step, no database.

- Public URL: *(add after deployment, e.g. https://24b031965.freedev.app)*
- Final commit: *(add after the last commit, `git rev-parse --short HEAD`)*

## Structure

```
index.html, education.html, subjects.html,
achievements.html, projects.html, plans.html, contact.html   pages
404.html                  error page
css/style.css             all styles
js/i18n.js                ALL visible text in kk / ru / en (content)
js/app.js                 language switcher, mobile menu, animations
assets/photo.jpg          owner's portrait (added by the owner)
docs/                     requirements, privacy, design, UML sources, tests, AI evidence
.htaccess                 UTF-8, 404 page, optional HTTPS redirect (InfinityFree / Apache)
```

## Run locally

```
python3 -m http.server 8000
```
Open http://localhost:8000/index.html. Add `?lang=kk`, `?lang=ru` or `?lang=en` to force a language.

## How languages work

Each page has elements with `data-i18n="key"`. `js/app.js` replaces their text with the value from
`js/i18n.js` for the chosen language, sets `<html lang>`, the page title and the meta description.
The choice is saved in `localStorage` and in the `?lang=` URL parameter. To change a text, edit only `js/i18n.js`.

## Deploy (InfinityFree)

1. Open File Manager, go to `htdocs`.
2. Upload the contents of this folder (not the folder itself), except `docs/`.
3. Open the HTTPS address of your subdomain and test every page and language.

## Third-party components and licenses

| Component | License |
|-----------|---------|
| Website code (HTML, CSS, JS) | MIT, see LICENSE |
| Text and portrait photo | All rights reserved by the owner |
| Fonts | System fonts only, nothing downloaded |
| Icons | Original inline SVG drawn for this project (simple outline shapes) |
| Libraries / CSS frameworks | None |

## Design

Bento-dashboard style (sidebar, rounded cards, gradient cards, dot-matrix numerals) inspired by a dashboard screenshot
supplied by the owner. Nothing was copied from it. See `docs/T3b_Visual_Design_Analysis.md`.

## Privacy

No phone number, address, grades or documents are published. No analytics or tracking cookies.
Only the language choice is stored in the visitor's own browser.

## AI assistance

Generated with Claude (Anthropic) and reviewed by the owner. See `docs/` for the AI workflow evidence.
