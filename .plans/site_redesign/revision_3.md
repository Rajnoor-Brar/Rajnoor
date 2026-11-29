# Revision 3: the old site, with selected changes

Date: 2026-11-14. Branch `classic`, started from `main` (the site before the redesign). The redesign stays on branch `redesign` for reference; nothing from it is lost.

## Why

You prefer the physical structure and layouts of the old site, especially Home. Some redesign decisions are worth keeping. So this branch starts from the old site and brings over only those.

## Your decisions (2026-11-14)

- Structure and layouts: the old ones. Signature pill on every page; old Home, old gallery, old credential cards, old About.
- **Projects and Credentials merge into one page**: the project gallery first, then the credential sections below it, in the old style.
- **Keep `/portfolio`.**
- **Project articles keep most of the redesign**: margin panel for the contents, numbered sections and figures, title block with a "Revised" date from git, sidenotes, Spectral as the only font inside articles.
- **Keep `/work/` addresses** (with redirects from `/projects/…`).
- **Keep Now inside About** (no separate Now page).
- **Home: a faint fast-forward button at the bottom edge** that skips the intro animation.
- Not kept: the removal of the `?` shortcuts overlay and the confirmation toasts. They return with the old site.
- Not kept: Spectral everywhere. Outside articles the old font mix returns.

## Phases

### A. Foundations (no visible change)
Port from `redesign`:
- PR build check (`build-check.yml`).
- Phase 1 repairs: Lambda and Notebook unpublished, PNG Open Graph cards, real meta descriptions, Bootstrap JS removed.
- "Revised" dates from git (`enableGitInfo`, `lastmod` order, `fetch-depth: 0`).
- Theme attribute always set before first paint.
- Prism colours wired to `colors.yaml › code` (they were light-only in dark mode).
- Search opens with `/`; input blurred on close.

### B. `/work/` addresses
Permalink rule, `aliases` on every project page, internal links, the path tests in `project-page-context.html`, `og-image.html`, `index.json`.

### C. Articles
The redesign's article body inside the old page:
- Title block: short title, subtitle, "Revised" date.
- Numbered sections (hanging numbers) and numbered figures; sidenotes; unframed figures with the dark-mode mat; Spectral and Inconsolata only.
- **Margin panel** on the left on wide screens: chapters (multi-page projects) and "On this page", built at build time from the `<h2 id>` headings. On narrow screens it folds above the article.
- The old page console (text-size and figure-width sliders, contents-mode cycle, chapter strip, scroll arc) goes; the panel replaces it.
- The pill stays as navigation.

### D. Work page (Projects + Credentials)
- `/work/`: the old gallery (groups and tag filters, as before), then the credential sections (Papers, Education, Exams, Skills, Languages, Certificates) with the old cards.
- One nav entry, "Work". `/credentials/` redirects to `/work/#credentials`.
- `data/credentials.yaml` keeps the old fields the cards need (icons, `level`, `band`, `show`) and also carries the `portfolio:` flags for `/portfolio`.

### E. Portfolio
Port `/portfolio` (one-sheet CV, prints to one A4 page). Navigation is the pill; its section labels stay in its own left margin. Adapt the template to the old credential types (`certificate` in place of `record`). `/cv/` redirects to it.

### F. About and Now
Old About layout plus a Now section (from `data/now.yaml`). `/now/` redirects to `/about/#now`; Home's Now line links there. Nav: Home · Work · About · Portfolio.

### G. Home
Old hero unchanged. Add a faint fast-forward control at the bottom edge: visible only while the intro plays; one click (or Enter) jumps to the finished state (calligraphy gone, bio typed, Now shown) and stamps the "seen" time. Also give the intro a way out if its timers stall.

### H. Clean-up and records
Remove what phases C–F make dead (Credentials and Now pages, page-console code, unused tokens). Update `CLAUDE.md`, `Notes.md`, `Issues.md`.

## Open points
- The SPA router was on in the old site and stays on here unless it breaks with the new article layout; checked in phase C. **Settled:** it works; two bugs fixed on the way (Notes N-47).
- The new 8-bit CPU article was written on `redesign` and is not committed yet (another session). It uses the article format this branch keeps, so it can be brought over once committed. (Issues I-39.)

## Status (2026-11-30)
Phases A–H done and committed on `classic`, not pushed. Decisions taken on the way: Notes N-43 to N-52 (N-51: Work is now Portfolio, the CV is the Dossier). Open: Issues I-37 to I-41.
