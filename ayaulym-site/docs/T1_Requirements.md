# T1. Requirements Baseline and Agile Plan

Project: Personal website of Ayaulym Nassipkali (KBTU, SITE), trilingual (KK / RU / EN).
Student ID: 24B031965. Course: Software Engineering, TSIS #01.

## 1. Audience, goals, scope

**Target audience**
- Admissions committees (master's programs, incl. Japan) and scholarship reviewers.
- Recruiters and hiring managers (QA / testing, project management, IT).
- KBTU instructors and peers.
- Collaborators and event organizers (modeling, mobile content, volunteering).

**User goals**
- Quickly understand who Ayaulym is, what she studies and what she has achieved.
- Read the content in Kazakh, Russian or English without getting lost.
- Find a safe way to contact her or open her LinkedIn.

**In scope**
- Static trilingual website: Home, Education, Subjects, Achievements and Activities, Projects, Plans, Contact and Privacy.
- Responsive layout (desktop and mobile), accessible navigation, language switcher on every page.
- Deployment on InfinityFree free hosting with HTTPS.

**Out of scope (exclusions)**
- User accounts, login and private areas (optional in the assignment; not implemented, so no fake login).
- Blog, comments, online payments, databases.
- Publishing grades, phone number, home address, documents, student card.

**Constraints**
- Free hosting and free subdomain only (InfinityFree); no paid hosting, domain or subscriptions.
- Individual work; deadline 06.12.2026 23:59:59; no resubmission.
- Content must be truthful and only what the owner is comfortable publishing.

**Risks**
| ID | Risk | Mitigation |
|----|------|-----------|
| R-01 | Poor Kazakh/Russian translation quality | Manual review by owner, native check of KK text |
| R-02 | InfinityFree outage / slow hosting | Backup of source in GitHub, test deployed site early |
| R-03 | Oversharing personal data | Content classification in T2, review before launch |
| R-04 | Unverified claims in AI-generated text | Owner confirms every claim; remove anything unverifiable |
| R-05 | Deadline pressure (4 days) | Prioritized backlog, MVP first |
| R-06 | Broken Cyrillic / Kazakh characters | UTF-8 everywhere, test on deployed site |

## 2. Functional requirements

| ID | Requirement |
|----|-------------|
| FR-01 | The home page shall show a short introduction, name, photo and a language selector. |
| FR-02 | The site shall provide full content in Kazakh, Russian and English. |
| FR-03 | A visitor shall be able to switch language from every main page and stay on the same page. |
| FR-04 | The Education page shall present KBTU, the major/school (SITE) and the previous high school. |
| FR-05 | The Subjects page shall list completed subjects with accurate short descriptions. |
| FR-06 | The Achievements page shall present hobbies, achievements and extracurricular activities. |
| FR-07 | The Projects page shall present projects (KBTU App, Secret Box) and link only to safe, public resources. |
| FR-08 | The Plans page shall present future study and career plans. |
| FR-09 | The Contact page shall give a LinkedIn link and a privacy-safe contact method. |
| FR-10 | The site shall include a short privacy statement in all three languages. |
| FR-11 | The selected language shall be remembered for the next visit (browser storage, no personal data). |
| FR-12 | Navigation shall be present on every page and work by keyboard. |

## 3. Non-functional requirements

| ID | Category | Requirement |
|----|----------|-------------|
| NFR-01 | Responsiveness | All pages shall be usable on screens from 360 px to 1920 px wide without horizontal scrolling. |
| NFR-02 | Usability | A visitor shall reach any page within 2 clicks from the home page. |
| NFR-03 | Accessibility | Semantic HTML, alt text for images, visible focus, text contrast ratio of at least 4.5:1, correct `lang` attribute. |
| NFR-04 | Privacy | The site shall not publish phone number, home address, grades, documents or other private identifiers. |
| NFR-05 | Security | The site shall be served over HTTPS, contain no secrets, and use no external scripts that are not needed. |
| NFR-06 | Performance | Each page shall load in under 3 seconds on a typical mobile connection; images shall be compressed (under 300 KB each). |
| NFR-07 | Maintainability | Content (translations) shall be separated from layout; code shall be documented in README.md and AGENTS.md. |
| NFR-08 | Compatibility | The site shall work in current Chrome, Firefox, Safari and Edge. |

## 4. User stories with acceptance criteria

IDs: US = user story, AC = acceptance criterion.

**US-01** As a recruiter, I want to see a short introduction on the home page, so that I understand who the owner is in 10 seconds.
- AC-01: Given I open the home page, When it loads, Then I see the name, photo, one-paragraph introduction and a language selector.

**US-02** As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I can understand all content.
- AC-02: Given I am on any page, When I choose "KZ", Then all texts, buttons, menu labels and the page title appear in Kazakh.

**US-03** As a visitor, I want to switch language without losing my place, so that I do not have to navigate again.
- AC-03: Given I am on the Projects page in English, When I switch to Russian, Then I stay on the Projects page and it is shown in Russian.

**US-04** As an admissions reviewer, I want to see education, subjects and achievements, so that I can evaluate the profile.
- AC-04: Given I open the Education page, When it loads, Then I see KBTU, the major and the previous school.
- AC-05: Given I open the Subjects page, When it loads, Then I see each subject with a short description.

**US-05** As a mobile user, I want a layout that fits my phone, so that I can read without zooming.
- AC-06: Given I open the site on a 375 px wide screen, When I scroll any page, Then there is no horizontal scroll and the menu is usable.

**US-06** As a visitor, I want a safe way to contact the owner, so that I can reach her without her exposing private data.
- AC-07: Given I open the Contact page, When it loads, Then I see a LinkedIn link and no phone number or home address.
- AC-08: Given I open the Privacy statement, When it loads, Then I see what data is and is not published, in the selected language.

**US-07** (extra) As a keyboard user, I want to navigate without a mouse.
- AC-09: Given I use only the Tab key, When I move through a page, Then every link and the language switcher is reachable and has a visible focus.

## 5. Prioritized backlog (MoSCoW)

| Priority | Item | Related |
|----------|------|---------|
| Must | Home page + language switcher | FR-01, FR-03 |
| Must | Three-language content files | FR-02, FR-10 |
| Must | Education, Subjects, Achievements, Projects, Plans, Contact pages | FR-04 to FR-09 |
| Must | Responsive layout, accessible markup | NFR-01, NFR-03 |
| Must | Deployment on InfinityFree with HTTPS | NFR-05 |
| Should | Remember language | FR-11 |
| Should | Subtle animations (respect reduced-motion setting) | NFR-03 |
| Should | Test traceability table and 12 tests | T6 |
| Could | Extra language (e.g. Japanese, for the master's plan) | optional |
| Won't | Login, database, blog | out of scope |

## 6. Agile iterations

**Iteration 1 (02-03.12): Requirements, design, first version**
- Requirements, content inventory, privacy review, sitemap, wireframes, UML, first AI-generated version.
- Checkpoint notes: *(fill in after teacher checkpoint #01: what the teacher approved or asked to change)*

**Iteration 2 (04-05.12): Test, fix, deploy, launch**
- Translation review, tests, agentic code review, deployment on InfinityFree, reflection, submission.
- Changes after checkpoint #02-#03: *(fill in what changed)*

> Note: the assignment asks to record what changed after each teacher checkpoint. If you cannot meet the teacher before the deadline, write honestly "No checkpoint held; self-review done" rather than invent feedback.
