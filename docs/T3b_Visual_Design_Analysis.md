# T3b. Visual Design Analysis and Design System

## 1. Reference analysis

Reference: a screenshot of a modern "medical dashboard" UI concept supplied by the owner (brand shown in the screenshot: "medora").
It is used only as **inspiration for style patterns**. No text, brand, logo, photo, icon or code was copied. The owner's content,
colors (pink and violet), icons (original inline SVG) and layout code are original.

| # | What the reference does | Why it works | How this website applies it |
|---|-------------------------|--------------|-----------------------------|
| 1 | **Bento grid**: many rounded cards of different sizes in one grid | Information is chunked; the eye scans card by card | 12-column CSS Grid, cards span 3 to 8 columns (`.bento`, `.s3` to `.s12`) |
| 2 | **Persistent left sidebar** with pill-shaped navigation, icons and small count badges | Clear structure, always visible location | Sidebar with 7 pills, icons, badges (6 subjects, 5 achievements ...); collapses into a Menu button on phones |
| 3 | **Large light-weight headline** next to a small info chip | Strong hierarchy without heavy bold text | H1 weight 300 + chip "Information Systems - KBTU" |
| 4 | **Dot-matrix (LED) numerals** for key figures | Memorable, technical look; numbers are scannable | Numbers drawn as SVG dots by `js/app.js` (3rd year, 20 students, team of 8, 4 years of judo) |
| 5 | **Soft mesh gradients** on feature cards | Adds depth and brand color without images | Pink, violet and pastel gradient cards with blurred color blobs (slow drift, off when reduced motion is set) |
| 6 | **Pill chips** for status and category | Compact labels, colour-coded | Chips for roles, tags, focus areas |
| 7 | **Light neutral background, white cards, soft shadows, 28-36 px radius** | Calm, premium, readable | Design tokens `--r-lg`, `--shadow`, lavender frame |
| 8 | **Data-visual accents** (sparkline, gauges, dots) | Cards feel "alive" | Only truthful visuals: 20 dots = 20 students, 8 dots = team of 8, 2014-2018 judo timeline; decorative bars are marked `aria-hidden` |
| 9 | **Photo card with floating labels** | Human focus, modern feel | Portrait card with three floating labels and a languages bar |
| 10 | **Black pill buttons with arrow icon** | Clear primary action | `.btn` black pill, ghost variant for secondary |

## 2. Design system (in `css/style.css`)

- **Color tokens:** ink `#1c1230`, body `#4f4466`, muted `#6e6385`, pink `#db2777`, violet `#6d28d9`, lime accent `#e4f58a`.
- **Typography:** system font stack (SF Pro on Mac, Segoe UI on Windows); weight 300 for display, 400-600 for text. No font downloads.
- **Shape:** radii 20 / 28 / 36 px; one shadow style.
- **Components:** sidebar nav item, card, gradient card, chip, button, dot-matrix numeral, dot grid, timeline, step list, language switcher.
- **Responsive:** 12 columns above 1180 px, 2 columns up to 1180 px, 1 column up to 700 px; sidebar becomes a top bar under 960 px.

## 3. Quality checks performed (headless browser)

- Automated accessibility audit (axe-core, WCAG 2 A/AA + best practices): 0 violations on 8 pages x 3 languages.
- Text contrast on gradient cards measured pixel by pixel (worst case background): all text at least 4.5:1 (large text 3:1).
- No horizontal scrolling at 375, 1024 and 1440 px; no JavaScript errors.
- All translation keys exist in kk, ru and en (135 keys).
- Reduced-motion preference disables animations.

## 4. Design decision D-04 (added to T3)

**Bento dashboard layout instead of a classic one-column portfolio page.**
- For: shows the owner's profile and projects at a glance; consistent components; professional look expected from an Information Systems student.
- Against: more CSS; dense pages need careful responsive rules.
- Why chosen: a recruiter or examiner sees education, projects, achievements and contact on the first screen, and the system is reusable for new content.

**D-05. Dot-matrix numerals drawn in SVG, not a downloaded font.** No third-party request, no license, small code (about 40 lines), accessible through `aria-label`.
