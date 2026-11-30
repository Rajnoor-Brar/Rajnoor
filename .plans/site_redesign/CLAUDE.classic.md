# CLAUDE.md (the working site, on `main`)

`CLAUDE.md` is git-ignored in this repository, so this tracked copy is the source: after changing it, copy it to the repository root as `CLAUDE.md`. Revision 3 (branch `classic`) was merged into `main` on 2026-11-30; `redesign` (revision 2) is recorded in `main`'s history but its files were not taken (Notes N-67).

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
# Local dev server with live reload
hugo server

# Production build (matches CI)
hugo --minify --baseURL "https://rajnoor.in/"
```

Hugo version: **0.154.0 Extended**, pinned in **two** places that must agree: `.github/workflows/hugo.yml` (deploy) and `.github/workflows/build-check.yml` (PR build). Local dev may run newer.
No Node/npm. All CSS and JS are hand-written. Built CSS/JS are not minified (only HTML is).

Deployment: GitHub Actions deploys to GitHub Pages on every push to `main` (`hugo.yml`). `build-check.yml` builds every PR to `main` without deploying and asserts the key pages and bundles exist and are non-empty. Both workflows fetch full git history (`fetch-depth: 0`) because "Revised" dates come from git.

The dev server does not always re-run asset templates after a `data/*.yaml` change; restart it if a token or data-driven value looks stale.

Design records live in `.plans/`: `Notes.md` (decisions, N-nn), `Issues.md` (open work, I-nn), `site_redesign/revision_3.md` (this branch's plan). Read them before reversing a decision.

## What this site is

The old site's structure and layouts (signature pill on every page, old Home hero, project gallery, credential cards, old About), with selected parts of the redesign: the article format with a margin contents panel, `/dossier`, `/portfolio/` addresses, Now (switched off, Issues I-45), and the non-visual fixes (Notes N-42 onward).

## Site structure

| URL | Source | What it is |
|---|---|---|
| `/` | `content/_index.html` + `shortcodes/homeHero.html` | Old hero: calligraphy, typed bio, Now line. Faint fast-forward button skips the intro. |
| `/portfolio/` | `content/projects/_index.html` + `layouts/projects/list.html` | Now (`#now`, `partials/now-section.html`), the project gallery (groups, tag filters), then the credential sections (`#credentials`), all in one column with one section format (`projectstyle/35-sections.css`) |
| `/portfolio/<file>/` | `content/projects/*.html|.md` + `layouts/projects/default.html` | Articles, in a `.sheet` with a left margin |
| `/about/` | `content/about.html` | Lede and links, centred; the credits (void kitty, copyright as its caption) at the bottom of the window |
| `/dossier/` | `content/dossier.html` + `layouts/dossier/single.html` | One-sheet CV built from data; prints to one A4 page |
| `/404.html` | `content/404.html` | |
| `/index.json` | `layouts/index.json` | Search index |

Redirects: front-matter `aliases` for `/projects/…` → `/portfolio/…` and `/cv/` → `/dossier/`. Old addresses whose new home is a fragment use `layout: redirect` (`layouts/_default/redirect.html`, front matter `redirect_to`): `/credentials/` → `/portfolio/#credentials`, `/now/` → `/portfolio/#now`. Those pages set `searchable: false` and `sitemap.disable`.

Project URLs come from `hugo.toml › permalinks`: pages `/portfolio/:sections[1:]/:contentbasename/`, sections `/portfolio/:sections[1:]/`. A single-page article is `/portfolio/<file>/`; a multi-page project (`content/projects/<name>/_index.html` plus chapter pages, `show`/`weight` in their front matter) is `/portfolio/<name>/` and `/portfolio/<name>/<chapter>/`, and its pages get a chapters list in the margin and chapter previous/next (`partials/project-page-context.html`). The content folder and internal section key are still `projects`; template tests use `.Path "/projects"`, never the URL. The one multi-page project, Lambda, is an unpublished test fixture: it builds only with `hugo server -e fixtures` / `hugo -e fixtures` (environment-targeted cascade in its `_index`, Notes N-54).

Navigation (the pill's nav panel, hard-coded in `baseof.html`): Home · Portfolio · Dossier · About (+ Notebook behind its flag). `data-nav-key` values: `home`, `projects` (the Portfolio page), `dossier`, `about`.

## Architecture

### Layouts
- **Base:** `layouts/_default/baseof.html`: theme before first paint, fonts, CDN assets, the pill (`#command-console`), page-gated KaTeX/Prism (`$needsLibs`: Portfolio, articles, notebook), `pageStyle` / `pageScript`, spotlight, shortcuts overlay, `#toast`.
- **Articles:** `projects/default.html`: `.top-spacer`, then `.page-body > .sheet` holding the contents panel (`aside.article-margin.m`: back link, chapters, "On this page" built at build time from the content's `<h2 id>` headings), the `article.article` (title block with "Revised" date, content), and previous/next links. Articles need `layout: default` in front matter.
- **Portfolio:** `projects/list.html`: breadcrumb + filter toggle, gallery groups, then `partials/credentials-list.html` in `section#credentials`.
- **Dossier:** `dossier/single.html` (content sets `type: dossier`).
- **Redirect:** `_default/redirect.html`.

### The sheet (`css/style/75-sheet.css`, global)
Used by articles and `/dossier`. `.sheet` is a centred column whose left padding is the margin (11rem margin, 2.5rem gutter, 38rem measure at its narrowest); a hairline rule sits in the gutter. From lg, articles use `.sheet--wide`: as wide as the /portfolio column (8/12 of the window) with the same 2.25rem inset, so the margin and text line up with the cards, never narrower than the old sheet; `/dossier` uses `.sheet--mid`, halfway between. The text column takes what is left, so the figure shortcode's `sizes` follows that formula (N-55). Anything with class `.m` floats into the margin beside the line it is written on (contents panel, sidenotes, `.sheet-label` section names in `.sheet-section`). Inside a sheet every font role points at Spectral (code stays Inconsolata). Below lg (991.98px) the margin folds: `.m` drops inline, labels become headings, the article contents panel becomes a wrapped run above the title. From lg the contents panel is sticky (pinned 1.5rem below the window's top, on the page background so the hanging section numbers slide under it) and its "On this page" numbers sit after the names in the column of those section numbers; `projectScript.js` marks the section being read with `aria-current="location"`. An article with sidenotes keeps the panel static (`.sheet:has(.sidenote)`), since the notes share the column (N-61). The pinned panel's top and bottom edges fade (a `--fade` band of page background), so whatever passes under it fades rather than meeting a line. Articles are `.sheet--paper`: the text column is a white card like the gallery's project cards (hairline border, `--radius-md`, `--shadow-panel`), drawn by the sheet's `::before` from the margin rule's place to 1.25rem inside the sheet's right edge, behind the text (`isolation: isolate`, `z-index: -1`); the margin stays on the page background. Folded below lg the whole sheet is the card; on phones it runs edge to edge without corners or shadow (N-68).

### Content convention
Content files are **HTML** with YAML front matter (Markdown for code- or maths-heavy articles: `Ellipsoidal_Channel.md`, `brookhaven.md`). Keys:

```yaml
---
title: "Heimdall"             # required — <title>, search index, h1 on articles (short name)
subtitle: "…"                 # articles: the one-sentence description under the title
description: "…"              # <meta description>, og:description, search index
active_nav: "projects"        # home | projects (Portfolio) | dossier | about | notebook
layout: default               # articles only
lastmod: 2026-11-13           # optional — pins the "Revised" date; otherwise git's last commit date
pageScript: "/js/foo.js"      # optional — one script
pageStyle:  "/css/foo.css"    # optional — one stylesheet (the SPA router swaps exactly one)
url: "/custom-slug/"          # optional
aliases: ["/old/path/"]       # optional
ogImage: "/path.png"          # optional
---
```

Articles: every `<h2 id>` is a numbered section (CSS counters; the number hangs in the margin) and appears in the contents panel; a heading written "Short name: explanation" is listed by its short name. Sidenotes: `{{< sidenote >}}…{{< /sidenote >}}`. Figures: `{{< fig src="…" alt="…" caption="…" >}}` (numbered by CSS); the caption is HTML, so write a literal `<` before a letter as `&lt;`, and use a backtick-quoted caption when it holds quotes; panel sizes `small` (three across), `medium` (two), `large`, `full`, all full width on phones). A Markdown table's caption is a `<p class="table-caption">` above a `<div class="table-wrap">` (blank lines inside the div). Markdown maths goes through `layouts/_markup/render-passthrough.html`, which escapes the TeX: without it `$0.2<y$` opens an HTML tag. A page whose `lastmod` is today also needs a `date`, or Hugo may date it in the future (UTC) and skip it. No `longTitle`, no `author`.

### Page assets
Page-specific CSS/JS live under `assets/` and run through `resources.ExecuteAsTemplate` (they may contain `{{ }}`). Bundles: when a sibling `<name>/` directory exists its numbered parts are concatenated in name order. **Bundle directory names MUST be all-lowercase. Never create a file at a bundle's own path.**

| Bundle | Parts | Loaded on |
|---|---|---|
| `css/style.css` | `assets/css/style/*.css`: `00-foundations`, `10-command-console`, `20-command-panels`, `30-controls`, `40-motion`, `50-overlays`, `60-toast-loader`, `70-images`, `75-sheet`, `90-utilities` | every page |
| `js/script.js` | `assets/js/script/*.js`: `00-page-loader`, `01-images`, `02-features`, `10-command-console-init`, `20-theme-and-toast`, `30-command-console-core`, `31-nav-position`, `32-interactions`, `60-spa-navigation` | every page |
| `css/projectstyle.css` | `assets/css/projectstyle/*.css`: `00-tokens`, `10-base`, `15-margin`, `20-article`, `25-blocks`, `30-gallery`, `35-sections`, `36-now`, `40-credentials`, `60-print` | Portfolio + articles |

Single-file page assets: `homeStyle.css`/`homeScript.js`, `aboutStyle.css`, `dossierStyle.css` (print rules included), `projectScript.js` (gallery filters, code-block copy, skill-meter pill), `404.css`/`404.js`, `notebookStyle.css`, `spotlight.js`, `shortcutHints.js`.

Class-name collisions matter because the Portfolio page loads the article and credential styles together: keep article rules under `.article`, credential rules under `cred-*` / `publication*` / `certificate*` / `skill-badge*`.

### SPA router (`60-spa-navigation.js`, on)
Intercepts same-origin link clicks, fetches the page, swaps `#page-content`, the single `#page-style` and `#page-script`, and the font link; horizontal slide between gallery and articles (`/portfolio/…`), vertical between top-level pages by nav order. Pages register teardown with `window.__registerCleanup(fn)`. Scrolls to `#hash` targets after a swap. Its first history entry keeps the full address (query and fragment).

### `data/` directory
| File | Drives |
|---|---|
| `projects.yaml` | `groups` (gallery headings, order) and `projects`: `slug`, `path`, `show`, `dossier`, `weight`, `group`, `tags`, `cardImage[_light/_dark]`, `cardTitle`, `cardText`. Order: `partials/project-order.html` (also prev/next on articles). |
| `credentials.yaml` | Sections for `/portfolio/` and `/dossier`: `section`, `key` (anchor and dossier key), `type` (`publication`, `certificate`, `skill`, `language`), entries with `show` (card on /portfolio/) and `dossier` (line on /dossier). Certificates may add `result` / `year` for the CV. |
| `dossier.yaml` | `/dossier`: name, affiliation, `revised` (by hand), `publishes_as`, abstract, contact, section order and margin labels |
| `now.yaml` | Now items (`verb`, `phrase`, `description`, `dossier`) |
| `labels.yaml` | Skill-level and language-band words |
| `heroPhrases.yaml` | Home typography and calligraphy |
| `script.yaml` | JS config: `home.timing`, spotlight toasts |
| `colors.yaml`, `style.yaml`, `toast.yaml` | Design tokens |

**The dossier rule:** an item appears on `/dossier` if and only if its `dossier:` is true (projects also need `show: true`). A section with nothing switched on is omitted.

### Home intro
`homeScript.js` draws the calligraphy, un-draws it, types the bio, then fades in the Now line and stamps `rj_hero_seen_at`. `showFinished()` is the single source of the finished page, used when the intro was seen in the last 12 h, under reduced motion, by the fast-forward button (`#hero-skip`, bottom centre, shown only while the intro plays), by Escape, and by a watchdog at 1.5× the planned length + 2 s. With scripts off a `<noscript>` style shows the finished page.

### Feature flags (`hugo.toml › [params.features]`)
| Flag | Effect |
|---|---|
| `notebook` (false) | Notebook section, nav entry, RSS, search entries |
| `now` (true) | Now on /portfolio, the line on Home (links there), the margin note on /dossier |
| `nowExpanded` (false) | Now descriptions open by default |
| `spotlight` (true) | Search overlay and pill search |
| `shortcutHints` (true) | `?` shortcuts overlay |

### Theming
`localStorage.theme` (`light` | `dark` | `auto`); the pill cycles it; `Alt+T`. A blocking inline script sets `data-bs-theme` before first paint. Theme-aware images: `partials/themedImg.html`.

### Math and code
KaTeX and Prism load on Portfolio, articles and notebook pages. `/dossier` loads neither: inline `\(x\)` in a paper title is rendered there as `<i>x</i>`. Code colours: `data/colors.yaml › code`.

### Print
Articles: `projectstyle/60-print.css`. Dossier: `@media print` in `dossierStyle.css` (A4, margin kept). The one place raw colour keywords are allowed.

## Design System Rules
- **Colours:** CSS custom properties generated from `data/colors.yaml` (`tokens`, `code`, `language_bands`). Always `var(--my-*)`, never hex. `--my-mat` is the light mat behind plots in dark mode.
- **Fonts:** role tokens in `data/style.yaml › fonts`; re-point roles in data, not in stylesheets. Outside sheets the old mix (Spectral titles, Montserrat UI, Slabo/Instrument Serif/Edu SA/Quicksand by page); inside sheets Spectral only.
- **Motion:** `--motion-fast` / `-base` / `-slow` and named one-offs; no raw `ms`/`s` in stylesheets. Reduced motion clamps durations (`40-motion.css`).
- **Breakpoints:** Bootstrap only: 576 / 768 / 992 / 1200 / 1400 (written as `max-width: 575.98px` etc.).
- **Z-index:** `--z-rail`, `--z-pill`, `--z-fixed`, `--z-overlay`, `--z-hints`, `--z-toast`, `--z-critical`.
- **`!important`:** avoid in new rules.
- **Toasts:** confirmations and failures, as in the old site.

### Persistence keys
| Key | Values | Purpose |
|---|---|---|
| `theme` | `light` \| `dark` \| `auto` | Theme mode |
| `navVert` / `navHorz` | `top`/`bottom`, `left`/`right` | Pill corner |
| `rj_hero_seen_at` | ms timestamp | Skip the Home intro if seen in the last 12 h |
| `rj_signature_pulse_seen` | any | The one-time discover pulse on the pill has played |

Conventions: `rj_*` prefix for new keys; primitives only.
