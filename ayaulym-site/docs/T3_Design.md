# T3. Software Design and UML

All diagram sources are editable text in `docs/diagrams/`:
- `sitemap.mmd` (Mermaid flowchart)
- `sequence_language_switch.mmd` (Mermaid sequence diagram, use case "visitor switches language")
- `components.mmd` (Mermaid class/component diagram)
- `wireframes.svg` and `wireframes.png` (low-fidelity wireframes: desktop and mobile)

To view a Mermaid diagram: open https://mermaid.live, paste the file content, take a screenshot for the report.

## 1. Sitemap

Home links to 6 pages: Education, Subjects, Achievements, Projects, Plans, Contact. Contact contains the privacy
statement and the LinkedIn link. A 404 page handles wrong addresses. The language switcher (KZ / RU / EN) is in the
header of every page. See `diagrams/sitemap.mmd`.

## 2. Wireframes

Desktop (1280 px): header with logo, navigation and language switcher; hero with name, role, introduction and
photo; four cards linking to main sections; footer with privacy link. Inner pages: title, lead sentence, cards.
Mobile (375 px): one column, menu button that opens the navigation list. See `diagrams/wireframes.png`.

## 3. Architecture

Static website, no server code and no database.

| Part | File | Responsibility |
|------|------|----------------|
| Pages | `*.html` | Semantic structure. Text elements carry `data-i18n="key"`. |
| Content | `js/i18n.js` | Dictionary of all texts: `en`, `ru`, `kk`. |
| Behaviour | `js/app.js` | Choose language, apply texts, mobile menu, scroll animation, photo fallback. |
| Presentation | `css/style.css` | Design tokens (CSS variables), responsive layout, reduced-motion rules. |
| Hosting | `.htaccess` | UTF-8, custom 404 page, optional HTTPS redirect. |

**Navigation:** a top navigation bar on every page (collapses into a menu button under 820 px). The current page is marked
with `aria-current="page"`. A skip link lets keyboard users jump to the main content.

**Language switching:** see the sequence diagram. Priority for the initial language: `?lang=` in the URL, then the saved
choice in `localStorage`, then the browser language, then English. On click, the script saves the choice, replaces all texts
without reloading, updates `<html lang>`, the page title and meta description, and adds `?lang=` to internal links so the
choice survives even if browser storage is blocked.

**Storage approach:** the only stored value is the language code in the visitor's browser (`localStorage`). No cookies,
no personal data, no server storage.

**Error handling:** missing translation falls back to English; missing photo falls back to initials; blocked storage is ignored;
no JavaScript shows a trilingual notice; wrong URL shows `404.html`.

## 4. Design decisions and trade-offs

**D-01. One page per section with a JavaScript dictionary, instead of separate folders per language (`/kk/`, `/ru/`, `/en/`).**
- For: one copy of the markup, so a layout fix is made once; all translations are in one file and easy to compare; the user stays on the same page when switching.
- Against: text is inserted by JavaScript, so the page shows no text without JavaScript (we added a notice) and search engines see less; the English fallback in `<title>` is the only static text.
- Why chosen: maintainability (NFR-07) and the "switch language without getting lost" requirement (FR-03) matter more than search ranking for a small portfolio site.

**D-02. System fonts and no CSS framework, instead of Google Fonts and Bootstrap/Tailwind.**
- For: faster loading (NFR-06), no third-party requests (better privacy, NFR-04), no licenses to track, no unused code.
- Against: less distinctive typography; more CSS written by hand.
- Why chosen: privacy and performance. The visual identity comes from the pink-purple gradient instead of fonts.

**D-03. No login and no contact form.**
- For: no attack surface, no personal data collected, no fake login (which the assignment gives no credit for).
- Against: visitors cannot message directly on the site.
- Why chosen: LinkedIn already provides a safe contact method.

## 5. Reuse and licensing

No external libraries, frameworks, fonts or images are used. Code is original (MIT, see `LICENSE`). Icons are original inline SVG shapes. The only external item is the portrait, which is the owner's own photo.

## 6. Visual design

The final layout (sidebar + bento grid, gradient cards, dot-matrix numerals) is analysed in `T3b_Visual_Design_Analysis.md`. The wireframes in `diagrams/wireframes.png` show the final structure.
