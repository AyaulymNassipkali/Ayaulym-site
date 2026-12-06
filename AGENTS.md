# AGENTS.md

Instructions for AI coding assistants working in this repository.

## Scope
Personal website of Ayaulym Nassipkali (KBTU, Information Systems, 3rd year) in Kazakh, Russian and English.
Static site only. Do NOT add frameworks, backends, accounts, forms, analytics, trackers or external fonts.
Only requirements listed in `docs/T1_Requirements.md` are in scope.

## Structure and commands
- Pages: `*.html`. Styles: `css/style.css`. Text: `js/i18n.js`. Behaviour: `js/app.js`.
- Run locally: `python3 -m http.server 8000`
- Syntax check: `node --check js/app.js && node --check js/i18n.js`
- Every `data-i18n` key used in HTML must exist in all three languages (`en`, `ru`, `kk`) in `js/i18n.js`.

## Conventions
- Semantic HTML (header, nav, main, section, article, footer), one `h1` per page.
- Visible text goes into `js/i18n.js`, never hard-coded in HTML (except proper names such as KBTU App and Secret Box, and the English fallback title/description).
- Mobile first; no horizontal scroll from 360 px to 1920 px.
- Colors only through CSS variables in `:root`; text contrast at least 4.5:1.
- Respect `prefers-reduced-motion`.
- Layout: sidebar + 12-column bento grid (`.bento`, `.s3`-`.s12`, `.half` for tablet). Gradient cards (`.g-pink`, `.g-violet`) use white text; `.g-peach` uses dark text.
- Key numbers use `<span class="dm" data-dm="20">` (dot-matrix SVG, drawn by `js/app.js`). Only show numbers that are true facts from `docs/T2_Content_Privacy_Ethics.md`.
- Icons are inline SVG; never add icon fonts or external libraries.
- External links use `rel="noopener noreferrer"`.
- Do not invent facts about the owner. Use only content from `docs/T2_Content_Privacy_Ethics.md`.

## Privacy rules (must never be violated)
Never publish: phone number, home address, grades, documents, student ID in page text, personal email.
Contact method is the LinkedIn link only.

## Acceptance criteria
AC-01 to AC-09 in `docs/T1_Requirements.md`. In short: all pages work in kk/ru/en, the language switcher is on
every page and keeps the current page, layout works on 375 px screens, privacy statement present, keyboard navigation works.

## Before finishing a change
1. Run the syntax check.
2. Open every page in all three languages.
3. Check that no secrets or private data were added.
