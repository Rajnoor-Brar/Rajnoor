# CLAUDE.md (branch `classic`)

`CLAUDE.md` is git-ignored in this repository, so this tracked copy travels with the branch. When this branch becomes the working site, copy it to the repository root as `CLAUDE.md` (the root copy in the main checkout describes the `redesign` branch).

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

## What this branch is

The old site's structure and layouts (signature pill on every page, old Home hero, project gallery, credential cards, old About), with selected parts of the redesign: the article format with a margin contents panel, `/portfolio`, `/work/` addresses, Now inside About, and the non-visual fixes (Notes N-42 onward).

## Site structure

| URL | Source | What it is |
|---|---|---|
| `/` | `content/_index.html` + `shortcodes/homeHero.html` | Old hero: calligraphy, typed bio, Now line. Faint fast-forward button skips the intro. |
| `/work/` | `content/projects/_index.html` + `layouts/projects/list.html` | Project gallery (groups, tag filters), then the credential sections (`#credentials`) |
| `/work/<file>/` | `content/projects/*.html|.md` + `layouts/projects/default.html` | Articles, in a `.sheet` with a left margin |
| `/about/` | `content/about.html` | Lede, links, Now (`#now`), credits |
| `/portfolio/` | `content/portfolio.html` + `layouts/portfolio/single.html` | One-sheet CV built from data; prints to one A4 page |
| `/404.html` | `content/404.html` | |
| `/index.json` | `layouts/index.json` | Search index |

Redirects: front-matter `aliases` for `/projects/…` → `/work/…` and `/cv/` → `/portfolio/`. Old addresses whose new home is a fragment use `layout: redirect` (`layouts/_default/redirect.html`, front matter `redirect_to`): `/credentials/` → `/work/#credentials`, `/now/` → `/about/#now`. Those pages set `searchable: false` and `sitemap.disable`.

Project URLs come from `hugo.toml › permalinks.page.projects = "/work/:contentbasename/"`. The content folder and internal section key are still `projects`; template tests use `.Path "/projects"`, never the URL.

Navigation (the pill's nav panel, hard-coded in `baseof.html`): Home · Work · About · Portfolio (+ Notebook behind its flag). `data-nav-key` values: `home`, `projects`, `about`, `portfolio`.

## Architecture

### Layouts
- **Base:** `layouts/_default/baseof.html`: theme before first paint, fonts, CDN assets, the pill (`#command-console`), page-gated KaTeX/Prism (`$needsLibs`: Work, articles, notebook), `pageStyle` / `pageScript`, spotlight, shortcuts overlay, `#toast`.
- **Articles:** `projects/default.html`: `.top-spacer`, then `.page-body > .sheet` holding the contents panel (`aside.article-margin.m`: back link, chapters, "On this page" built at build time from the content's `<h2 id>` headings), the `article.article` (title block with "Revised" date, content), and previous/next links. Articles need `layout: default` in front matter.
- **Work:** `projects/list.html`: breadcrumb + filter toggle, gallery groups, then `partials/credentials-list.html` in `section#credentials`.
- **Portfolio:** `portfolio/single.html` (content sets `type: portfolio`).
- **Redirect:** `_default/redirect.html`.

### The sheet (`css/style/75-sheet.css`, global)
Used by articles and `/portfolio`. `.sheet` is a centred column whose left padding is the margin (11rem margin, 2.5rem gutter, 38rem measure); a hairline rule sits in the gutter. Anything with class `.m` floats into the margin beside the line it is written on (contents panel, sidenotes, `.sheet-label` section names in `.sheet-section`). Inside a sheet every font role points at Spectral (code stays Inconsolata). Below lg (991.98px) the margin folds: `.m` drops inline, labels become headings, the article contents panel becomes a wrapped run above the title. The contents panel is static, not sticky (it would cover sidenotes).

### Content convention
Content files are **HTML** with YAML front matter (Markdown for code-heavy articles, e.g. `Ellipsoidal_Channel.md`). Keys:

```yaml
---
title: "Heimdall"             # required — <title>, search index, h1 on articles (short name)
subtitle: "…"                 # articles: the one-sentence description under the title
description: "…"              # <meta description>, og:description, search index
active_nav: "projects"        # home | projects | about | portfolio | notebook
layout: default               # articles only
lastmod: 2026-11-13           # optional — pins the "Revised" date; otherwise git's last commit date
pageScript: "/js/foo.js"      # optional — one script
pageStyle:  "/css/foo.css"    # optional — one stylesheet (the SPA router swaps exactly one)
url: "/custom-slug/"          # optional
aliases: ["/old/path/"]       # optional
ogImage: "/path.png"          # optional
---
```

Articles: every `<h2 id>` is a numbered section (CSS counters; the number hangs in the margin) and appears in the contents panel; a heading written "Short name: explanation" is listed by its short name. Sidenotes: `{{< sidenote >}}…{{< /sidenote >}}`. Figures: `{{< fig src="…" alt="…" caption="…" >}}` (numbered by CSS). No `longTitle`, no `author`.

### Page assets
Page-specific CSS/JS live under `assets/` and run through `resources.ExecuteAsTemplate` (they may contain `{{ }}`). Bundles: when a sibling `<name>/` directory exists its numbered parts are concatenated in name order. **Bundle directory names MUST be all-lowercase. Never create a file at a bundle's own path.**

| Bundle | Parts | Loaded on |
|---|---|---|
| `css/style.css` | `assets/css/style/*.css`: `00-foundations`, `10-command-console`, `20-command-panels`, `30-controls`, `40-motion`, `50-overlays`, `60-toast-loader`, `70-images`, `75-sheet`, `90-utilities` | every page |
| `js/script.js` | `assets/js/script/*.js`: `00-page-loader`, `01-images`, `02-features`, `10-command-console-init`, `20-theme-and-toast`, `30-command-console-core`, `31-nav-position`, `32-interactions`, `60-spa-navigation` | every page |
| `css/projectstyle.css` | `assets/css/projectstyle/*.css`: `00-tokens`, `10-base`, `15-margin`, `20-article`, `25-blocks`, `30-gallery`, `40-credentials`, `60-print` | Work + articles |

Single-file page assets: `homeStyle.css`/`homeScript.js`, `aboutStyle.css` (Now included), `portfolioStyle.css` (print rules included), `projectScript.js` (gallery filters, code-block copy, skill-meter pill), `404.css`/`404.js`, `notebookStyle.css`, `spotlight.js`, `shortcutHints.js`.

Class-name collisions matter because Work loads the article and credential styles together: keep article rules under `.article`, credential rules under `cred-*` / `publication*` / `certificate*` / `skill-badge*`.

### SPA router (`60-spa-navigation.js`, on)
Intercepts same-origin link clicks, fetches the page, swaps `#page-content`, the single `#page-style` and `#page-script`, and the font link; horizontal slide between gallery and articles (`/work/…`), vertical between top-level pages by nav order. Pages register teardown with `window.__registerCleanup(fn)`. Scrolls to `#hash` targets after a swap. Its first history entry keeps the full address (query and fragment).

### `data/` directory
| File | Drives |
|---|---|
| `projects.yaml` | `groups` (gallery headings, order) and `projects`: `slug`, `path`, `show`, `portfolio`, `weight`, `group`, `tags`, `cardImage[_light/_dark]`, `cardTitle`, `cardText`. Order: `partials/project-order.html` (also prev/next on articles). |
| `credentials.yaml` | Sections for `/work/` and `/portfolio`: `section`, `key` (anchor and portfolio key), `type` (`publication`, `certificate`, `skill`, `language`), entries with `show` (card on /work/) and `portfolio` (line on /portfolio). Certificates may add `result` / `year` for the CV. |
| `portfolio.yaml` | `/portfolio`: name, affiliation, `revised` (by hand), `publishes_as`, abstract, contact, section order and margin labels |
| `now.yaml` | Now items (`verb`, `phrase`, `description`, `portfolio`) |
| `labels.yaml` | Skill-level and language-band words |
| `heroPhrases.yaml` | Home typography and calligraphy |
| `script.yaml` | JS config: `home.timing`, spotlight toasts |
| `colors.yaml`, `style.yaml`, `toast.yaml` | Design tokens |

**The portfolio rule:** an item appears on `/portfolio` if and only if its `portfolio:` is true (projects also need `show: true`). A section with nothing switched on is omitted.

### Home intro
`homeScript.js` draws the calligraphy, un-draws it, types the bio, then fades in the Now line and stamps `rj_hero_seen_at`. `showFinished()` is the single source of the finished page, used when the intro was seen in the last 12 h, under reduced motion, by the fast-forward button (`#hero-skip`, bottom centre, shown only while the intro plays), by Escape, and by a watchdog at 1.5× the planned length + 2 s. With scripts off a `<noscript>` style shows the finished page.

### Feature flags (`hugo.toml › [params.features]`)
| Flag | Effect |
|---|---|
| `notebook` (false) | Notebook section, nav entry, RSS, search entries |
| `now` (true) | Now on About, Home and /portfolio |
| `nowExpanded` (false) | Now descriptions open by default |
| `spotlight` (true) | Search overlay and pill search |
| `shortcutHints` (true) | `?` shortcuts overlay |

### Theming
`localStorage.theme` (`light` | `dark` | `auto`); the pill cycles it; `Alt+T`. A blocking inline script sets `data-bs-theme` before first paint. Theme-aware images: `partials/themedImg.html`.

### Math and code
KaTeX and Prism load on Work, articles and notebook pages. `/portfolio` loads neither: inline `\(x\)` in a paper title is rendered there as `<i>x</i>`. Code colours: `data/colors.yaml › code`.

### Print
Articles: `projectstyle/60-print.css`. Portfolio: `@media print` in `portfolioStyle.css` (A4, margin kept). The one place raw colour keywords are allowed.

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
