# Issues: things to remove, clean or check later

Open items for this repository. Decisions are in `Notes.md`. Each issue says what it is, where it lives, why it is still open, and what closes it.

States: **open**, **blocked** (waiting on something named), **parked** (deliberately later), **closed** (keep the entry, add the date).

---

## On branch `classic` (revision 3, from 2026-11-14)

This file came over from `redesign`. Some entries below describe that branch, not this one. Since N-51, the page called Work in I-37 to I-42 is "Portfolio" (`/portfolio/`) and the CV called `/portfolio` is the "Dossier" (`/dossier/`).

| Issue | On `classic` |
|---|---|
| I-01 SPA router off | **Does not apply.** The router is on here and works with the new article layout; checked: article to article, article to Work, Home to `/about/#now`. Two bugs fixed (N-47). |
| I-02 groups and filters off | **Does not apply.** Both are on: the old gallery. |
| I-03 cleanup chain has no caller | **Does not apply.** The router calls it. |
| I-12, I-22, I-23, I-33, I-34, I-35 | Describe the redesign's Home, pill and margin shell; not on this branch. |
| I-19, I-30 | Only the portfolio abstract (`data/portfolio.yaml`) is a draft here; About and Home keep their old copy. |
| I-04, I-25, I-26, I-28, I-31, I-32, I-36 | Apply as written. I-25: Heimdall and Brookhaven are pinned to 13 November 2026 (N-50). |
| I-29 | Applies to this branch's pages too: see I-37. |

### I-37 · Phases C–G checked by measurement, not watched · open
- **What:** the browser pane was hidden for most of this work, so it painted no frames: screenshots lagged or came out blank, and anchor scrolling did not happen in it. Checked instead: positions and computed styles at 1400 and 375 px, no sideways scroll, console clean, SPA hops, dark-mode mat on a figure, prints in headless Chrome (portfolio one A4 page; an article with no contents panel), the `/credentials/` redirect landing scrolled to the section (headless Chrome, in an iframe), and the fast-forward button by events (click, Escape, leaving mid-intro, letting the intro run out).
- **Not seen by eye:** the fast-forward button's look over the calligraphy; the credentials section in dark mode; the articles read through at phone width; `/portfolio` at tablet width.
- **Closes when:** each is looked at once in a normal browser window.

### I-38 · "On this page" sits above the title on phones · open
- **What:** below lg the contents panel folds above the article. On Heimdall, whose headings are long, it takes about 240 px before the title at 375 px.
- **Options:** shorter headings, or "Short: longer" headings (the panel lists the short part); or hide "On this page" on phones only and keep the back link and chapters.
- **Closes when:** you choose.

### I-39 · The 8-bit CPU article is on the other branch · blocked
- **What:** `content/projects/8-bit-cpu.html`, its images in `assets/resources/CPU_8_bit/` and its `data/projects.yaml` entry exist only as uncommitted files in the main checkout (branch `redesign`, another session's work). They use the article format this branch keeps, so they port as they are, plus a `portfolio:` flag.
- **Closes when:** that work is committed, then brought over here.

### I-40 · `CLAUDE.md` describes the other branch · open
- **What:** `CLAUDE.md` is git-ignored. The copy in the main checkout describes `redesign`. This branch's version is tracked as `.plans/site_redesign/CLAUDE.classic.md` (a copy sits at this worktree's root).
- **Closes when:** the branch you keep is settled and its version is copied to the root `CLAUDE.md` in the main checkout.

### I-41 · Article pages load fonts they no longer use · open
- **What:** Instrument Serif and Slabo 27px load on every Work and article page (`$isProject` in `baseof.html`), but articles now use Spectral only; the gallery on `/work/` still needs them. Also unused before this branch: font roles `my-font-hero`, `-nav`, `-button`, `-form`, `-caption`.
- **Closes when:** the font request is split by page (gallery vs article) and the unused roles are deleted. Small win; no visible change.

### I-45 · Now is switched off · open
- **What:** `features.now = false` in `hugo.toml` (2026-11-30), which closes I-44. The Now section on /portfolio, the line on Home and the margin note on /dossier are compiled out; `data/now.yaml`, `partials/now-section.html`, `36-now.css` and `shortcodes/nowList.html` stay in the tree. `/now/` still redirects to `/portfolio/#now`, which now lands at the top of /portfolio.
- **Closes when:** Now is turned back on with current items and date in `data/now.yaml`, or deleted for good with its partial, stylesheet, shortcode, data file and the `/now/` redirect.

### I-44 · Now is six months old · closed 2026-11-30
- **Closed by:** I-45 (Now switched off).
- **What:** `data/now.yaml › updated` is "May 2026" and the two items (learning ML and Rust, exploring High Energy Physics) predate the Brookhaven report. It now opens /portfolio, so a stale date is the first thing a reader sees there.
- **Closes when:** the items and the date are brought up to date (or the section is switched off with `features.now = false`).

### I-43 · Brookhaven: credit and skill levels · open
- **Co-author:** the report's Acknowledgement (left out of the page, N-56) calls it the work of "both of us group members", but no partner is named anywhere, and the page reads as one person's work. If there was a partner, name them, for example in the subtitle or a line under the title.
- **Skill levels:** Pythia 4, Rivet 4, Sherpa 3, ROOT 3 (of 10) were set without asking. ROOT has no `used_in`: its one project, Lambda, is unpublished. Logos added 2026-11-30 (N-57).
- **Closes when:** both are confirmed or corrected.

### I-42 · Credential section headings outrank the gallery's · closed 2026-11-30
- **What:** on `/work/` the credential sections keep their old headings (Spectral, up to 2rem, each over a rule), which are larger than the gallery's group headings above them. The page reads as gallery, then six equally loud sections.
- **Closes when:** you are happy with it, or the credentials get one "Credentials" heading with smaller section titles under it.
- **Closed by:** both halves now use the credentials' heading, width and row (N-52).

---

## Kept but switched off

These exist in the tree and do nothing. Each needs a decision eventually: bring back, or delete.

### I-01 · SPA router is disabled, code kept · open (in effect since phase 3)
- **What:** `assets/js/script/60-spa-navigation.js`, gated by `params.features.spaRouter = false` with a build-time `{{ if }}` around the whole file, so none of it is in the built `script.js`. Kept with it: `#nav-arc` markup (gated) and styles (`60-toast-loader.css`), the SPA transition keyframes in `40-motion.css`, the `.page-body` wrappers in the project templates, the `data-lib` attributes in `baseof.html`, and the cleanup chain (I-03).
- **Why kept:** your call (N-11); you may want client-side navigation back.
- **It will not work if simply switched on.** Not run since the margin shell landed. Known breaks: it swaps `#page-content` only, but Home and the other pages now have different chrome (pill vs margin), so a hop between them would leave the wrong navigation on screen; the pill's scripts (`js/console.js`) load on Home only; the active-nav marker moved to `assets/js/console/33-nav-rail.js`; page-console and scroll-arc hooks were removed. The file has `typeof` guards for the missing globals, untested.
- **Closes when:** you either re-enable it (it then needs to swap the chrome too, and a test on every page type), or delete the file, the flag, the kept pieces above and the related CLAUDE.md sections. Revisit at phase 8.

### I-02 · Project groups and tag filters are disabled, code and data kept · open (in effect since phase 5)
- **What:** flags `params.features.projectGroups` and `projectFilters` in `hugo.toml`, both false. Kept behind them: `groups`, `group` and `tags` in `data/projects.yaml` (groups still decide list order); the grouped markup and filter chips in `layouts/projects/list.html`; `partials/_internal/project-grid.html` and `partials/project-card.html`; the filter script in `assets/js/projectScript.js`; group, card and chip styles in `assets/css/projectstyle/30-gallery.css`. Script and styles are inside build-time checks, so they are not shipped while off.
- **State:** a build with both flags on succeeds and the markup, script and styles appear. It was not looked at in a browser: the card grid was designed for a wide page and now sits in a 38rem column, so expect it to need restyling. The filters also work on the flat list (rows carry the same class and `data-tags`).
- **Fixed on the way:** tags containing a space ("Monte Carlo") were split on spaces and could never match their chip; `data-tags` is now `|`-separated.
- **Why kept:** your call (N-11). They become useful again when the list is long.
- **Closes when:** the project count reaches about eight and they are switched on and restyled, or they are deleted.

### I-03 · Cleanup chain has no caller while the router is off · open
- **What:** `window.__registerCleanup` in `assets/js/script/05-helpers.js` and its callers in `spotlight.js`, `homeScript.js`, `shortcutHints.js`, `credScript.js`. Harmless with full page loads, but dead.
- **Closes when:** I-01 is resolved either way.

### I-04 · Lambda stub pages · closed 2026-11-30 (kept as a test fixture, N-54)
- **What:** `content/projects/lambda/` (three stub pages) and its `show: false` entry in `projects.yaml`.
- **Now:** a test fixture for multi-page projects, never published. An environment-targeted cascade in `lambda/_index.html` builds it only with `-e fixtures` (`hugo server -e fixtures`, `hugo -e fixtures`); the default production and development builds leave it out, and their output is unchanged. `longTitle` became `subtitle`; the stub text names only the two chapters that exist.
- **Kept on purpose:** `show: false` in `projects.yaml`, so its tags never reach the published filter chips and it has no gallery card even under fixtures (open it by address: `/portfolio/lambda/`); the three `/projects/lambda/…` aliases stay on `content/projects/_index.html`, since unrendered pages emit no aliases.
- **If it is ever published for real:** remove the cascade, move those aliases onto the Lambda pages, set `show: true`.

### I-05 · Notebook · parked
- **What:** `content/notebook/`, `layouts/notebook/`, `notebookStyle.css`; flag off but pages still built.
- **Done:** unpublished 2026-11-13 (`build: never` with cascade in `notebook/_index.html`).
- **Closes when:** launched when there are three real entries (remove the block and set `features.notebook = true`).

---

## To remove or clean

### I-06 · Revision-1 prototype is stale · open
- **What:** `.plans/site_redesign/prototype/`. Colours, foot signature, corner marks and home page no longer match the design.
- **Closes when:** phase 4 is done (the real templates replace it as the reference), then delete; or refresh it sooner if you want to see revision 2 before building.

### I-07 · Preview server entries in `.claude/launch.json` · open
- **What:** `redesign-proto` (added during this work, serves the repo root on port 8097) goes when I-06 closes. A pre-existing entry, `aman`, serves `/tmp` on port 8099 and looks unrelated to this site.
- **Closes when:** `redesign-proto` removed with the prototype; you confirm whether `aman` is needed.

### I-08 · Bootstrap JS bundle appears unused · closed 2026-11-13
- **What:** `bootstrap.bundle.min.js` in `baseof.html`. No `bootstrap.*` call or `data-bs-toggle/target/dismiss` found by search.
- **Closed by:** phase 1. Removed; filters, spotlight, theme and the article page checked in the browser with no console errors.

### I-09 · Bootstrap CSS, three icon fonts, Google Fonts CDN · parked (phase 8, optional; D6)
- **Closes when:** replaced by a small utilities file, inline SVG icons and self-hosted fonts, or you decide to leave them.

### I-10 · `!important` used about 50 times · parked
- **What:** mostly `homeStyle.css`, `20-command-panels.css`, `70-images.css`. More than the policy in CLAUDE.md implies.
- **Closes when:** reviewed after I-09, since many exist to override Bootstrap.

### I-11 · Corner-move arrow keys become undocumented · closed 2026-11-13 (phase 7)
- **What:** the shortcuts overlay is removed (N-09) but arrow-key corner moving stays. Nothing will tell a visitor the keys exist.
- **Closes when:** a `title` hint on the mini-map is added, or the arrow keys are dropped.
- **Closed by:** the corner mini-map has a `title` that names the arrow keys.

### I-12 · CLAUDE.md is out of date · closed 2026-11-14 (phase 8)
- **What:** lists six files in `projectstyle/` (there are eight); calls `img.html` "always safe" (it failed on an SVG on 2026-11-13); will describe removed systems after the redesign.
- **Closes when:** rewritten to match the tree at the end of phase 8.
- **Closed by:** CLAUDE.md rewritten for the new structure: chrome, margin shell, pages, data files (incl. the portfolio rule), flags, Home intro, current tokens and keys.

### I-13 · Hugo version differs between local and CI · open
- **What:** local `0.154.5`, CI pins `0.154.0`. The pin now lives in two files, `hugo.yml` and `build-check.yml`, and must be changed in both.
- **Closes when:** CI pin raised to match, or local pinned.

---

## To verify or fix

### I-14 · Uncommitted Heimdall/Brookhaven work on `main` · closed 2026-11-13
- **What:** `data/projects.yaml`, `layouts/partials/img.html`, `project-page-context.html`, two content pages, `25-blocks.css`, two image folders.
- **Closed by:** commit `25f4d1b2` on `main`, after a clean production build. **Not pushed**, so the two pages are not live yet; pushing `main` deploys them. Left out of the commit on purpose: `.plans/` (untracked) and `.claude/launch.json` (see I-07).

### I-15 · No build check on pull requests · open (written, not yet proven)
- **What:** CI builds only on push to `main`, which also deploys. A template error reaches the live site.
- **Done so far (2026-11-13):** `.github/workflows/build-check.yml`, committed on `redesign`: builds on pull requests to `main` with read-only permissions, never deploys, then checks that seven key output files exist and are not empty. YAML parses; the same build and file check pass locally.
- **Not proven:** it has never completed a run on GitHub. Commits stay local by your instruction, so this stays unverified until you push.
- **Closes when:** a pull request from `redesign` shows a green run.
- **Limit:** it only guards changes that go through a pull request. A direct push to `main` still deploys unchecked, as today.

### I-16 · `~ascii` in the Ellipsoidal article · blocked on you
- **What:** `content/projects/Ellipsoidal_Channel.md` has `load("curves.txt", "~ascii")`; MATLAB's flag is `-ascii`.
- **Closes when:** you confirm against your working script and the article is corrected or left.

### I-17 · Wide equations overflow on phones · closed 2026-11-13
- **What:** the matrices in the Ellipsoidal article are wider than a phone column. They will scroll inside their own box; a readable version needs hand-chosen line breaks.
- **Closed by:** phase 4. At 375 px, 2 of the 19 display equations (the matrices) are wider than the column and scroll inside their own box; the page itself does not scroll sideways. They are left to scroll on purpose. Also fixed: the Markdown table in the same article was cut off at the page edge on phones; it now scrolls in its own box.

### I-18 · Never tested · open
- **What:** Safari, Firefox, a real phone, a screen reader, print, widths above 1024 px, and animation timing (the audit's browser pane froze CSS animations).
- **Closes when:** each is checked at least once after phase 7. Print is checked in phase 6.

### I-19 · Copy only you can write · blocked on you
- **What:** two paragraphs for About; two sentences for Home; which projects are `featured:`; which credentials start with `portfolio: false`.
- **Closes when:** supplied, or I draft and you edit. Needed by phases 6 and 7.

---

## Parked ideas

Not planned; listed so they are not lost. From `site_audit/13-directions.md`.

- Cite-this (BibTeX) on `/portfolio`.
- A live figure in the Ellipsoidal article (the prototype has a working one).
- Errata list per article.
- Build-time math rendering (D5).
- A real collision event from Heimdall on the home page.
- Now generated from repository activity.

### I-20 · A closed pull request and its commits remain on GitHub · open
- **What:** on 2026-11-13 the `redesign` branch was pushed and draft PR #2 opened before your "don't push" arrived. The PR is closed and the remote branch deleted, but GitHub keeps a closed PR and its commits reachable (including `.plans/` as it was then, and the Heimdall/Brookhaven commit).
- **Closes when:** you accept that, or ask GitHub support to remove the PR. Nothing further can be done from here.

### I-21 · About page may depend on an entrance animation to be readable · closed 2026-11-13
- **What:** in a hidden browser tab the About page stayed faded out. Probably the same frozen-animation artefact as the pill, but content should not start invisible.
- **Closed by:** phase 3. About is plain text in the margin shell; the entrance animation and the full-height stage are gone.

### I-22 · Shortcuts overlay now exists on Home only · closed 2026-11-13 (phase 7)
- **What:** since phase 3 the `?` overlay and its script ship only with the pill, because it documents the pill's keys. It is deleted in phase 7 (N-09).
- **Closes when:** phase 7 removes it.
- **Closed by:** the shortcuts overlay, its script, styles, `?` button, `shortcutHints` flag and `--z-hints` token are deleted.

### I-23 · Subpages are in the margin shell but still carry old page designs · closed 2026-11-13 (phase 6)
- **What:** the article keeps its bordered panel and centred title; the project list keeps cards, groups and the filter toggle; Credentials and Now still exist as pages; the nav words are still Projects / Credentials / About / Now.
- **Closes when:** phases 4 (articles), 5 (work list) and 6 (portfolio, About) land.

### I-24 · "Search ready" toast still appears on first spotlight open · closed 2026-11-13 (phase 7)
- **What:** the design keeps toasts for failures only. The confirmation toasts go in phase 7.
- **Closes when:** phase 7.
- **Closed by:** search and the theme switch no longer show toasts; failures still show inside the search panel itself.

### I-25 · "Revised" dates follow git · open
- **What:** an article's "Revised" line is the date of the last commit that touched its file, unless `lastmod:` is set in its front matter (N-20). Any commit to the file moves the date, including a reformat. Heimdall and Brookhaven currently read 13 November 2026; Ellipsoidal Channel is pinned to 4 June 2026.
- **Also:** a clone without full history gives every page the newest commit's date. Both workflows now set `fetch-depth: 0`; that change has not run on GitHub.
- **Closes when:** you are happy with the dates shown, or pin each article with `lastmod:`.

### I-26 · Ellipsoidal Channel has no abstract · open (yours to write)
- **What:** Heimdall opens with "In short." and Brookhaven with "Abstract."; Ellipsoidal Channel goes from the title straight to "Introduction". On wide screens that leaves about 100 px of empty space between the title and the first heading, because headings start below the margin's contents list (N-22).
- **Closes when:** it gets two or three sentences of abstract, or you accept the gap. The two run-in labels ("In short", "Abstract") could also be made the same word.

### I-27 · Dark-mode plot mat not seen · closed 2026-11-13
- **What:** in dark mode, article images get a light mat (`--my-mat`, new token) and a small border. The rule is in place but was not checked by eye: the browser pane was hidden during phase 4 and lazy-loaded images did not load in it.
- **Closed by:** seen on Brookhaven in dark mode at phone width during phase 5: plots sit on a light mat with a thin border. Ellipsoidal Channel's images were not looked at in dark mode; that falls under I-29.

### I-28 · Sidenotes exist but no article uses one · open
- **What:** `{{< sidenote >}}…{{< /sidenote >}}` is built and tested (a throwaway page for the shortcode, injected markup for the layout at both widths). None of the three articles has a note yet; which sentences deserve one is your call.
- **Closes when:** at least one real note is written and read in place.

### I-29 · Phase 4 was checked by measurement, not by eye, below the first screen · open
- **What:** the first screens of Heimdall were seen in light mode at desktop width. After that the browser pane was hidden, so the rest (Brookhaven, Ellipsoidal, dark mode, 375 px) was verified from computed styles and element positions: no sideways page scroll, nothing outside the text column, numbers and contents match, code colours applied. That catches breakage, not ugliness.
- **Closes when:** the three articles are read through once in both themes at both widths.

### I-30 · Drafted copy on About and `/portfolio` · blocked on you
- **What:** I wrote the two About paragraphs (`content/about.html`), the portfolio abstract (`data/portfolio.yaml › abstract`) and the two-sentence Home intro (`data/heroPhrases.yaml › typography › intro`) from what the site already says. They are drafts in your voice, not yours. Also check N-28 and N-29: the language words, "CGPA", and the renamed exam titles are my readings of your data.
- **Closes when:** you have rewritten or approved them.

### I-31 · Print checked in headless Chrome only · open
- **What:** `/portfolio` prints to one A4 page in Chrome's PDF output. Not tried: Safari, Firefox, a real printer, Letter paper. Chrome's PDF showed a thin gray strip at the foot of the page; it comes from a page background, which browsers leave out of a normal print, and I did not track it down.
- **Closes when:** printed once from the browser you actually use.

### I-32 · The CV grows past one page silently · open
- **What:** nothing warns when `/portfolio` spills onto a second page. With today's flags it fills about 90% of one page; turning the four certificates on will probably push it over.
- **Closes when:** you accept two pages, or trim after adding items.

### I-33 · Home still shows the old Now line and layout · closed 2026-11-13 (phase 7)
- **What:** the Now line on Home now links to `/about/#now` but keeps its old styling and inline style block; Home is rebuilt in phase 7.
- **Closed by:** Home rebuilt; the Now line is part of the new layout.

### I-34 · Home intro timing checked by script and headless frames, not watched · open
- **What:** the browser pane was hidden for all of phase 7, so it rendered no frames and could not focus the pill. Checked instead: the timeline in headless Chrome at 0.7 s (words drawn) and 1.9 s (content in); typing, caret stop and the end of the intro with real timers by firing the start event by hand; skip on a key press; no replay within 12 h; the timer fallback when frames stall (content at 3.7 s); no sideways scroll at 375 px; Home with every script removed. Not checked by eye: the pill opening, the search button inside it, the words fading out, and the typing as one smooth sequence.
- **Closes when:** Home is watched once in a normal browser window, first visit and repeat visit, and the pill opened.

### I-35 · The pill's toast styles and variants are unused · closed 2026-11-14 (phase 8)
- **What:** nothing calls `showToast` now except image-load failures, the copy-code failure and the switched-off filters. `data/toast.yaml` variants `theme-day`, `theme-night`, `success` and `neutral` are probably dead.
- **Closes when:** phase 8 removes what has no caller.
- **Closed by:** removed the `success`, `error`, `theme-day` and `theme-night` toast variants; `neutral` (default), `info` (filters) and `warning` (image and copy failures) remain.

### I-36 · Two static files with no reference in the site · open
- **What:** `static/sparks.png` and `static/keety_head.svg` (the root copy; the favicon uses `static/favicon/keety_head.svg`) are not referenced by any template, stylesheet or content. They may be linked from outside (old shares, profiles), so I left them.
- **Closes when:** you confirm nothing outside links to them, then delete them.

