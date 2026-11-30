# Notes: decisions log

What was decided, when, and why. Newest at the bottom. Open work lives in `Issues.md`; this file only records decisions so nobody re-argues them.

Format: **N-nn** · date · decision. Then why, and what was rejected.

---

## Site redesign (started 2026-11-13)

Source documents: `site_audit/` (the audit), `site_redesign/design_plan.md` (design, revision 2), `site_redesign/working_plan.md` (phases).

**N-01** · 2026-11-13 · **Rethink the site rather than repair it** ("Path 2" in `site_audit/12-verdict.md`).
Why: the audit found the site minimalist in content and heavy in mechanism. Rejected: Path 1, keeping the design and polishing it.

**N-02** · 2026-11-13 · **The site is not a single page.** The one-sheet "preprint" layout from revision 1 becomes `/portfolio`, a pseudo-CV to send to people.
Why: you were not excited by a one-page site. Rejected: revision 1's home-as-whole-site.

**N-03** · 2026-11-13 · **Three sections: Home, Work, About, plus `/portfolio`.** Credentials and Now stop being pages.
Rejected: keeping today's five pages; adding Notebook as a fourth section now.

**N-04** · 2026-11-13 · **Home keeps the handwriting hero**, trimmed to about 2 s and skippable, followed by intro and work links.
Rejected: plain intro with no animation (my recommendation); collision-event hero; signature-as-hero.

**N-05** · 2026-11-13 · **Navigation: signature pill on Home, margin column on every other page.**
Rejected: margin everywhere (my recommendation); pill everywhere; plain top row. Known cost: two navigation systems (see I-11 context in `Issues.md` and `design_plan.md` §9).

**N-06** · 2026-11-13 · **Look: margin with sidenotes, and Spectral as the only text face.** Colours stay as today.
Rejected by you: paper/blackboard palette, signature at the foot of the page.

**N-07** · 2026-11-13 · **`/portfolio` is a web page that prints**, built from the data files.
Rejected: a committed PDF (second copy to maintain); screen-only page.

**N-08** · 2026-11-13 · **`/portfolio` lists projects, papers, education and exam ranks, technical skills and languages. Every item has a YAML bool, `portfolio: true|false`, that decides whether it appears.**
Skills and languages are plain lists (no dot meters, no band pills). edX certificates start with the flag off.

**N-09** · 2026-11-13 · **Kept: corner moving and spotlight search. Removed: shortcuts overlay and article reading controls** (text-size and figure-width sliders, TOC mode cycle).
I recommended cutting corner moving to drag only; you kept all of it.

**N-10** · 2026-11-13 · **Sidenotes are typeset only.** No handwritten notes, so no accent colour for them.

**N-11** · 2026-11-13 · **The SPA router (D1) and project groups and tag filters (D2) are disabled, not deleted.** Their code and data stay in the repo behind feature flags, off.
Why: you want the option to bring them back. My default had been to delete both. Scope: this applies to D1 and D2 only; other removals in the plan are still deletions unless you extend this rule. Tracked as I-01 and I-02.

**N-12** · 2026-11-13 · **Defaults accepted without change:** D3 `/work/` URLs via Hugo permalinks with redirects; D4 colours unchanged plus a plot mat; D5 KaTeX stays in the browser; D6 Bootstrap CSS, icon fonts and font hosting as an optional last phase; D7 Now as a section on About plus a line on Home; D8 text theme switch at the foot of the margin; D9 `/cv/` redirects to `/portfolio/`.
(You answered "no preference" on D4–D9 and did not select D3.)

**N-13** · 2026-11-13 · **`.plans/Notes.md` and `.plans/Issues.md` are the running record**: decisions here, things to remove or clean later there.

**N-14** · 2026-11-13 · **The margin folds below Bootstrap `lg` (992 px), not at 56rem as the design said.**
Why: the project rule is Bootstrap breakpoints only. The sheet is 54.5rem wide, so `lg` is the first breakpoint that fits it.

**N-15** · 2026-11-13 · **The margin theme switch has two states, not three.** It names the other mode ("Dark" on a light page). Choosing the mode your system already prefers stores `auto`, so the page follows the system again; choosing the other stores it explicitly. The pill on Home keeps the three-step icon cycle. Both write the same `theme` key.
Why: a text switch cannot show "auto" without explaining it. Rejected: a three-word cycle in the margin.

**N-16** · 2026-11-13 · **Page chrome is a front-matter choice: `chrome: pill | margin | none`.** Default is `pill` on Home and `margin` elsewhere; the 404 sets `none` (design plan, pages table).

**N-17** · 2026-11-13 · **Pulled forward from phase 4 into phase 3:** deleting the page console, the text-size and figure-width sliders, the contents-mode cycle, the chapter strip and the scroll arc (markup, scripts, styles, `data/script.yaml › project.sliders`).
Why: their markup left the article template in phase 3; keeping scripts and styles for elements that no longer exist for one phase had no benefit. Consequence: between phase 3 and phase 4 an article has no contents list.

**N-18** · 2026-11-13 · **Navigation destinations live in `data/nav.yaml`, read by both the pill and the margin.** The pill's scripts are a separate bundle (`assets/js/console/` → `js/console.js`) loaded only where the pill is rendered. The nav words stay Projects / Credentials / About / Now until phases 5 and 6 create the pages that replace them.

**N-19** · 2026-11-13 · **Article front matter: short `title`, the long sentence as `subtitle`, no `author`, no `longTitle`.** For Ellipsoidal Channel the old long title became the subtitle and the old subtitle ("A detailed analysis of Theory and Code") was dropped.
Why: the h1 is the project's name; the sentence under it says what the article does. The old subtitle said nothing the title did not.

**N-20** · 2026-11-13 · **"Revised" dates come from git** (`enableGitInfo`), with a front-matter `lastmod:` winning when set. Ellipsoidal Channel is pinned to 2026-06-04, its last text change; this redesign only changed its layout. Both workflows now fetch full history, which the dates need.
Rejected: hand-written dates only (they go stale); git only (any reformatting commit would move the date).

**N-21** · 2026-11-13 · **Sections are numbered by CSS, not in the content.** Every `<h2 id>` in an article is a section: the number hangs in the margin and the margin's contents list is built from the same headings at build time. A heading written "Short name: explanation" is listed by its short name.

**N-22** · 2026-11-13 · **A section heading always starts below the margin head** (`clear: left`), so its hanging number cannot overlap the contents list. Cost: an article that goes straight from title to first heading shows a gap there on wide screens (I-26).

**N-23** · 2026-11-13 · **Code colours now come from `data/colors.yaml › code`** (they were defined but never applied; Prism's light-only theme was showing in dark mode). Five unused tokens were removed: `page-color`, `page-border`, `code-color`, `subtitle-color`, `abstract-bg`.

**N-24** · 2026-11-13 · **Project URLs are `/work/<file name>/`**, set by `permalinks` in `hugo.toml` with `:contentbasename`, so renaming a title never moves a URL. Ellipsoidal Channel keeps its hand-written slug (`/work/ellipsoidal-channel/`). Every old `/projects/…` address redirects through `aliases`; the three unpublished Lambda addresses redirect to `/work/`. The content folder is still `content/projects/` and the internal key is still `projects` (D3).

**N-25** · 2026-11-13 · **Starting values for the new flags in `data/projects.yaml`:** `featured: true` for Heimdall and Brookhaven (the two the design shows on Home); `portfolio: true` for all three published projects. Yours to change (I-19).

**N-26** · 2026-11-13 · **List order is unchanged and has one source**, `partials/project-order.html`: groups in data order, then weight. The flat list, the grouped view and an article's previous/next links all read it.

**N-27** · 2026-11-13 · **`/portfolio` data model.** `data/portfolio.yaml` holds name, affiliation, the revised date, abstract, contact lines and the section list (order and margin labels). `data/credentials.yaml` is a list of sections with a `key` and a `type` (`publication`, `record`, `skill`, `language`); `show:` became `portfolio:`. An item is on the page only when its flag is true, and a section with nothing on is left out with its heading. A project also needs `show: true`, because the page links to it.
Tested: turning one edX certificate on, LaTeX off and Brookhaven off changed exactly those three things.

**N-28** · 2026-11-13 · **Skills and languages are plain two-column lists.** `level` and `band` are gone. A skill lists the projects it was `used_in` (links) and an optional `note`; a language has a `note`. I turned the old bands into words: Punjabi "native", Hindi "fluent", English "IELTS band 8" (you had rated English one step below Hindi; the test score says it more exactly). The IELTS certificate entry is therefore off, like the three edX ones.

**N-29** · 2026-11-13 · **Wording changes I made in the data, for you to check:** "IIT GATE 2026" → "GATE 2026"; "AIR" → "All India Rank"; "B.Sc (Hons)" → "B.Sc. (Hons)"; "Matlab" → "MATLAB"; the 8.85 is labelled "CGPA"; exams are listed newest first; Heimdall's card sentence now ends "chained by one TOML file" (it stopped at "a TOML"). The paper title carries `<i>q</i>` instead of KaTeX markup, so `/portfolio` loads no math library.

**N-30** · 2026-11-13 · **The date under the name is written by hand** (`data/portfolio.yaml › revised`). The page is built from data files, and Hugo has no git dates for those.
Rejected: the content file's git date (it never changes); the newest date on the site (an article edit would move the CV's date).

**N-31** · 2026-11-13 · **On paper `/portfolio` is one A4 page.** The margin, its labels and the signature are kept; navigation, Search and the theme switch are not. The contact lines move under the name and the Contact section is dropped; each project prints its address after its name. Print colours are named outright (black, gray), the same exception as the article print sheet.

**N-32** · 2026-11-13 · **Margin labels are a shared component** (`.sheet-label` in `.sheet-section`, `75-sheet.css`), used by `/portfolio` and About. Below `lg` a label becomes a heading above its section.

**N-33** · 2026-11-13 · **About is two paragraphs, Contact and Now.** The feature flag `nowPage` is renamed `now` and covers all three places Now appears (About, Home, the portfolio margin note); `nowExpanded` is deleted with the page it served. `/now/` redirects to `/about/`, `/credentials/` and `/cv/` to `/portfolio/`. Navigation is Work, About, Portfolio.

**N-34** · 2026-11-13 · **Deleted with the Credentials page:** the three `cred*` partials, `credentialsList`, `credScript.js`, `credStyle.css`, `nowStyle.css`, `data/labels.yaml`, the band colours, the credentials spacing tokens and the 32 logo files in `assets/resources/creds/` (nothing draws them now; they are in git history).

**N-35** · 2026-11-13 · **Home is one static column** (`layouts/index.html`, replacing `homeHero.html`): name, two-sentence intro, featured projects (`featured: true`), links to every section, Now line. All of it is in the HTML; with scripts off it is a plain page.

**N-36** · 2026-11-13 · **The handwriting intro is CSS over the finished page,** not a sequence that builds it. A tiny inline script adds `.hero-play` to `<html>` before first paint unless the intro was seen in the last 12 hours or reduced motion is on; under that class the words draw (1.1 s), hold until 1.4 s, fade (0.3 s) and the content fades in (0.4 s), so content is fully on screen at about 2.1 s. `homeScript.js` only adds skip (any key, click, wheel, touch), the typed name (caret stops when done) and the "seen" timestamp. Durations are `data/style.yaml › motion` (`hero-*`).
Why: the old hero hid all content behind about 8 s of JavaScript. Rejected: keeping the typed bio lines (they repeated the intro).

**N-37** · 2026-11-13 · **A timer ends the intro if the CSS animation stalls.** CSS animations only advance while the browser paints, so a tab opened in the background, or a stalled renderer, would otherwise show a blank page. The timer fires at the intro's length plus 1.5 s (`data/script.yaml › home.timing.fallback_margin`). Found because the browser pane, hidden, painted no frames and the content stayed invisible.

**N-38** · 2026-11-13 · **The pill:** visible and resting at the first paint (no fade-in, R drawn); the `?` button is replaced by a search button; the corner mini-map's `title` names the arrow keys; hidden when scripts are off, since it cannot open without them. Removed: the shortcuts overlay (markup, `shortcutHints.js`, CSS, flag, `--z-hints`), the one-time "discover" pulse on the signature (and its `rj_signature_pulse_seen` key), the theme-change toast, the "Search ready / retrying / slow / unavailable" toasts (the search panel still says when the index fails to load, with a Retry button), and the unused `[data-rj-copy]` handler.

**N-39** · 2026-11-14 · **I-01 (router) and I-02 (groups, filters) stay switched off and kept**, as you decided in N-11. Phase 8 did not reopen that; it only made the router's styles compile out with its flag, as its script already did, so nothing of it ships while it is off.

**N-40** · 2026-11-14 · **Removed as dead (no reference left anywhere):** colour tokens `bb-color-mode`, `my-gold`; font roles `my-font-subtitle`, `-nav`, `-button`, `-form`, `-lede`, `-caption`; motion `loader-fade`, `loader-reduced`; `z-critical`; `shadow-sm`; `glow-sm`, `glow-lg`; four toast variants; utilities `.nowrap`, `.flex-center`, `.truncate`; two empty asset folders. Kept although no stylesheet names it: `bs-body-bg` (Bootstrap's own CSS reads it) and `my-shadow-color` (the shadow tokens use it). Old storage keys in visitors' browsers (font size, contents mode and the like) are left alone: nothing reads them and they are a few bytes.

**N-41** · 2026-11-14 · **Optional D5 (build-time math) and D6 (drop Bootstrap CSS, icon fonts → SVG, self-host fonts) not done.** They stay parked (I-09). Reason: each is a separate, riskier change with its own testing, and none blocks the redesign.

## Revision 3 (2026-11-14)

**N-42** · 2026-11-14 · **The redesign's look is dropped; the old site's structure and layouts come back.** Work continues on branch `classic`, started from `main`; branch `redesign` is kept as it is. Kept from the redesign: `/portfolio`, the article format with a margin contents panel, `/work/` addresses, Now inside About, and the non-visual fixes. Projects and Credentials merge into one page (gallery, then credentials). Home keeps the old hero and gains a faint fast-forward button. Plan: `site_redesign/revision_3.md`.
Supersedes N-04 (trimmed hero), N-05 (margin navigation), N-06 (margin look and Spectral everywhere), N-09 (shortcuts overlay removal), N-35 to N-38 (new Home). The redesign's records above stay as history.

**N-43** · 2026-11-30 · **Articles sit in a `.sheet` inside the old page.** The pill stays; the old page console (text-size and figure-width sliders, contents-mode cycle, chapter strip, scroll arc, flag `scrollArc`) is removed with its scripts and styles. The contents panel (back link, chapters, "On this page") sits in the left margin and is static, as on `redesign`: a sticky panel would slide over sidenotes, which share the margin. Below lg it becomes a wrapped run above the title. Previous/next are plain links.
Leftover keys in visitors' browsers (`rj_doc_font_size`, `rj_doc_figure_width`, `rj_page_console_contracted`, `rj_page_console_contracted_sm`, `rj_chapter_strip_collapsed`) are left alone, as in N-40.

**N-44** · 2026-11-30 · **The sheet geometry is global** (`css/style/75-sheet.css`) and shared by articles and `/portfolio`. Inside a sheet every font role points at Spectral. This includes `/portfolio`, although the revision-3 decision was "old font mix outside articles": the portfolio is new on this branch, prints, and reads as a typeset document like the articles. Easy to reverse: drop the font overrides from `.sheet` and put them on `.article`.

**N-45** · 2026-11-30 · **Work = gallery + credentials, one stylesheet and one script.** The credential styles became `projectstyle/40-credentials.css` and the skill-meter script joined `projectScript.js`, because the SPA router swaps exactly one page stylesheet and one page script. The one colliding class (`.abstract` on paper cards) is now `.publication__abstract`; a bare `.card { width: 45% }` is scoped to the credential cards; the article's `.katex` size rule is scoped to `.article`.

**N-46** · 2026-11-30 · **Redirects to a fragment use a small layout** (`_default/redirect.html`), since Hugo aliases cannot carry a `#`: `/credentials/` → `/work/#credentials`, `/now/` → `/about/#now`. It calls `location.replace()` first and keeps a meta refresh for readers without scripts. Checked in headless Chrome: lands scrolled to the section.

**N-47** · 2026-11-30 · **Router fix:** its first history entry rewrote the address to the bare pathname, dropping `?query` and `#fragment`, so a link to a section landed at the top of the page. It now leaves the address alone. Also fixed in the move to `/work/`: its article test still looked for `/projects/`.

**N-48** · 2026-11-30 · **`/portfolio` on the old credential data:** degrees, exams and certificates are `certificate` entries; the CV prints `result` (else `marks`) and `year` (else `date`), so "CGPA 8.85" and "ongoing" are set as CV fields; languages print their band's word (Native, Fluent, Proficient); inline `\(x\)` in a paper title becomes `<i>x</i>`. Education and exams are listed newest first, on `/work/` too. Section keys: papers, education, exams, skills, languages, certificates (certificates start with `portfolio: false`).

**N-49** · 2026-11-30 · **Home fast-forward:** a fast-forward glyph centred on the bottom edge (the pill only sits in corners), 35% opacity, shown only while the intro plays. Click, Enter or Escape shows the finished page and stamps the seen time. A watchdog ends the intro at 1.5× its planned length plus 2 s if timers stall. Leaving Home mid-intro through the router clears the watchdog and the Escape listener, so the intro is not marked seen from another page.

**N-50** · 2026-11-30 · **Removed:** the Credentials page (`content/credentials.html` is now a redirect), the Now page and `nowStyle.css` (its rules moved into `aboutStyle.css`), the `credentialsList` shortcode (now `partials/credentials-list.html`), the Credentials and Now nav entries, the `nowPage` flag (now `now`), five article colour tokens in `colors.yaml › code` that only the old article CSS read. Heimdall and Brookhaven pin `lastmod: 2026-11-13`, the last change to their text.

**N-51** · 2026-11-30 · **Renamed: Work → Portfolio, Portfolio → Dossier.** The project-and-credentials page is now "Portfolio" at `/portfolio/`, articles at `/portfolio/<name>/`; the one-sheet CV is "Dossier" at `/dossier/` (`/cv/` still redirects). Nav: Home · Portfolio · Dossier · About. Files and data follow: `layouts/dossier/`, `dossierStyle.css`, `data/dossier.yaml`, and the flag that puts an item on the CV is `dossier:` (it was `portfolio:`, which would now read as "on the Portfolio page"). The dossier's projects section is labelled "Projects". No redirects from `/work/…` or the old `/portfolio/` CV: neither was ever deployed; `/projects/…`, `/credentials/` and `/now/`, which were, still redirect. Supersedes the address parts of N-42 to N-50.

**N-52** · 2026-11-30 · **The Portfolio page is one column with one section format.** Project groups and credential sections share the column width (the credentials' `col-lg-8`), the heading (the credentials' Spectral 500, up to 2rem), the rule and the row (`projectstyle/35-sections.css`). Project cards: up to three per row (one on phones, two from 576px, three from 1200px; about 280px wide at 1440px), left-aligned, slightly smaller text. Four per row was tried and dropped: about 200px cards at 1440px.

**N-53** · 2026-11-30 · **Multi-page projects keep their folder in the address.** Permalinks are `/portfolio/:sections[1:]/:contentbasename/` for pages and `/portfolio/:sections[1:]/` for sections, so a project in `content/projects/<name>/` (an `_index` plus chapter pages) lands at `/portfolio/<name>/` and `/portfolio/<name>/<chapter>/`. Single-page articles are unchanged. Found by publishing Lambda in a scratch copy: under the old rule its chapters were flattened to `/portfolio/<chapter>/` (two projects with a chapter of the same name would collide) and its landing page kept `/projects/lambda/`, because the page rule does not cover sections. The published site's output is identical before and after.

**N-54** · 2026-11-30 · **Lambda is a test fixture, built only in the `fixtures` environment.** Its `_index` carries `cascade: [{build: {render: never, list: never}, target: {environment: "{production,development}"}}]`; on Hugo 0.154 the cascade applies to the `_index` itself as well as its chapters, so one block gates all three pages. Replaces the unconditional `build: never` of 2026-11-13: the pages were unreachable, so nothing checked that multi-page projects still worked. `hugo server -e fixtures` serves the site with Lambda at `/portfolio/lambda/`.

**N-55** · 2026-11-30 · **Articles are as wide as the Portfolio column; the Dossier is halfway.** From lg, `.sheet--wide` (articles) is `max(old sheet, 8/12 of the window)` with a 2.25rem inset, so the margin's left edge and the text's right edge line up with the Portfolio cards (at 1440px: 276 to 1164px, text 672px instead of 608px). `.sheet--mid` (Dossier) is halfway between the old sheet and that column (916px at 1440px, unchanged below about 1310px). Below about 1310px the Portfolio column is narrower than the old sheet, so articles keep their old width there rather than shrink. No cap: at 1920px article text is 992px, about 120 characters a line. Print is untouched (print rules set `max-width: none`). The `fig` shortcode's `sizes` now follows the text column.

**N-56** · 2026-11-30 · **Brookhaven is the PG report.** `content/projects/brookhaven.md` is converted from the report's blog version (`~/Public/PG_Report/Blog/index.md`, 24 November 2026) by a one-off script: all six chapters, 24 figures (63 plots and diagrams in `assets/resources/Brookhaven/{diagrams,zeus,h1,eic}/`), 16 tables and 44 references, with every citation linked to its entry. Left out as print formalities: the submission line (degree, roll number, supervisor), the Acknowledgement, and the chapter roadmap at the end of 1.4 (the margin contents does that). Kept from the old page: the Links box (repository, HEPData). Replaces the November talk write-up, whose caveats (Sherpa's noisy weights, the EIC curves run with the lepton PDF off) the report resolves. Three site fixes came with it: maths passthrough is now escaped (a render hook; `$0.2<y<0.7$` was swallowing text), `fig` captions are HTML (links, code), and `small` figure panels go full width on phones. Skills gained Pythia, Sherpa, Rivet and ROOT, with provisional levels and no icons.

**N-57** · 2026-11-30 · **Project cards are inset like the publication cards; the new skills have logos.** `.project-card` takes the publications' `--cred-card-pad` (0.9rem, `data/style.yaml › credentials`): the image is a panel with 0.5rem corners inside the card instead of a full-bleed top with a divider, and the title and text line up with its edges. Skill logos from the projects' own sites (Pythia, Sherpa, ROOT; Rivet from its repository), made 256px square PNGs with transparency like the others: Sherpa cropped to its mountains (the lettering is illegible at 20px) with a dark-theme variant whose black wedges are light; Rivet's white photo background cut away.

**N-58** · 2026-11-30 · **The project row is inset, not the cards.** Reverses the card half of N-57 (a misreading: the padding was meant for the row). Cards are full-bleed again; the row takes `padding-inline: max(0px, 5% - var(--cred-card-gap) / 2)`, the inset the credential cards get from being two 45%-wide cards with a 3rem gap, so both kinds of card start at the same distance from the section's rule at every width (0 on phones, 7px at 1024px, 20px at 1440px, 36px at 1920px). Cost: three-across cards are about 9px narrower (218px at 1200px, 266px at 1440px).

**N-59** · 2026-11-30 · **ROOT's icon is the flat black logo** (`ROOT_black.png` from root.cern), with an inverted white copy for the dark theme (`skl_root_black.png` / `skl_root_white.png`), replacing the shadowed white disc of N-57.

**N-60** · 2026-11-30 · **Now moved from About to the top of Portfolio.** It sat on About as a list under the links and read as out of place there; on Portfolio it is the first section, in the same heading, date-line and rule format as the project groups and credentials (`partials/now-section.html`, `projectstyle/36-now.css`), so the page reads: what I'm working on, what I've done, credentials. The Home line and `/now/` now lead to `/portfolio/#now`; the Dossier's margin note is unchanged. About is the lede and links, centred, with the credits at the bottom of the window. The `nowList` shortcode keeps only the Home snippet.

**N-61** · 2026-11-30 · **The article contents panel stays in view.** Reverses "static, not sticky" (N-43, design plan): from lg `.article-margin` is a sticky float, 1.5rem below the window's top, scrolling on its own if taller than the window. The reason for static, sidenotes sharing the margin column, does not apply to any article today, and an article that does use sidenotes keeps the panel static (`.sheet:has(.sidenote)`). The panel has the page background and sits one layer up, so a heading's hanging number passes under it rather than through its text. The "On this page" numbers now follow the names, in one column on the margin's right edge, the column the section numbers hang in. `projectScript.js` marks the current section (the last heading above the top third of the window, the last one at the page's end) with `aria-current="location"`, styled like the current chapter.

**N-62** · 2026-11-30 · **Articles on paper; the pinned contents panel fades at its edges.** `.sheet--paper` (articles only; the Dossier keeps the page background) paints `--my-white` from the margin's hairline rule to the sheet's right edge, full height, so the text column reads as a sheet and the margin as the desk; below lg the whole folded sheet is paper. In dark mode `--my-white` is #111, a shade darker than the page. The sticky panel's background is a gradient: a 1.5rem band at the top and bottom goes from transparent to the page background, so a heading's hanging number fades as it passes under instead of being cut at a line. The panel reaches up into its top band (negative margin, matching padding), so its text pins where it did.

**N-63** · 2026-11-30 · **Fixed: a #section link replayed the page.** Following a fragment link fires `popstate`, and the router's handler fetched and re-rendered whatever page the address named, the current one included, so clicking an "On this page" entry (or Back/Forward between sections) played the page-change transition. The router now keeps `renderedPath`, the page on screen; a `popstate` that lands on it is left to the browser's own scrolling (restoring a saved scroll position when there is no fragment). Links and Back/Forward between pages are unchanged.

**N-64** · 2026-11-30 · **The contents panel grows leftward so entries keep to one line.** From lg the panel is wider than the 11rem margin column by the empty page beside the sheet (half the window less the sheet, plus the sheet's padding, less 1rem), at most 10rem; its right edge, and with it the number column, stays where it was. Every entry on Brookhaven and Heimdall fits on one line from 1200px; at 992px there is about 70px of room and Heimdall's longest heading still wraps.

**N-65** · 2026-11-30 · **8-bit CPU article from the report.** `content/projects/8-bit-cpu.md` is the text of `CPU_8_bit/report/report-body.tex` (the Nov 14 report body), in the Brookhaven conventions: Markdown, nine numbered h2 sections, captioned tables, `\tag{n}` equations, references. Dropped as print-only or empty: the report-structure paragraph, every figure placeholder and every "realised circuit and results" placeholder (no bench results exist yet). Corrected while porting: coordination is 19 ICs, not 18; the ALU is 40 % (21 of 52), not 42 % of 50; eq. (8)'s reason now names the 74163's synchronous load (the report still gave the 74193-era "PC clocked by S1"); four datasheet references for parts the design does not use (74LS138, 74LS151, 74LS377, AS6C1008) removed. The opcode diagram and the card SVGs come from the redesign branch's draft of this page. Listed with `dossier: true`, weight 5 in Experimentation. The later report in `report/8_Bit/` (Nov 21) has real schematics, photos and a construction section; not used.

**N-66** · 2026-11-30 · **8-bit CPU article rebuilt from the later report (replaces N-65's source).** The article now follows `CPU_8_bit/report/8_Bit/Content.tex` and `Abstract.tex` (Nov 21) instead of the Nov 14 `report-body.tex`, which it supersedes: 51 ICs, a different parts list (7411 fetch clocks, 7448 displays, a 7474 in the reset path, Z/P/N all stored), page-mode programming, and the bench result. The clock board worked; with more boards powered the rails fell to 2.6–3.4 V and the machine did not run reliably, and the power analysis and remedies are kept. Ported as eight sections: background (logic families, building blocks, timing, the 555), architecture, board by board, software and verification, construction and testing, the complete circuit, conclusion. Dropped as print-only: the report's guide to itself, the generic memory, display and stored-program theory, the IC pinout appendix, and Mano and Patterson, cited only from those parts. The tikz timing diagram has no image, so the state table stands in for it. Figures: the report's schematic SVGs (vector, on the dark-mode mat), the full-adder PNG, the board layout and both photos (resized by `img.html`). The full circuit links to its full-size SVG. The opcode diagram is kept. The card text now mentions the power problem.

**N-67** · 2026-11-30 · **Revision 3 is the site; branches consolidated into `main`.** `main` was fast-forwarded to `classic`, then `redesign` (revision 2) was merged with `-s ours`: its eleven commits are in `main`'s history, but none of its file changes, since classic replaced it and a real merge would undo classic in almost every file. `sidequest` and `sleek` were already contained in `main`. The `redesign` branch's uncommitted 8-bit CPU draft is in a GitHub Desktop stash (`!!GitHub_Desktop<redesign>`), untouched; the article in `main` (N-66) supersedes it. Nothing pushed: pushing `main` deploys.

**N-68** · 2026-11-30 · **The article's paper is a card; smaller subtitle.** Replaces N-62's flat paper: the text column is now a white card with the project cards' hairline border, 12px corners (`--radius-md`) and `--shadow-panel`. From lg it is the sheet's `::before` (which draws the margin rule on unpapered sheets), spanning from the rule's place to 1.25rem inside the sheet's right edge, so the text has the same 1.25rem inset on both sides, full height, behind the text via `isolation: isolate` and `z-index: -1`. The margin, its contents panel and the hanging section numbers stay on the page background, outside the card. Below lg the whole folded sheet is the card; on phones it runs edge to edge, without side borders, corners or shadow. Subtitles are 80 % of their old size: 1.1rem (was 1.375rem), 0.96rem below lg (was 1.2rem).

**N-69** · 2026-11-30 · **Subtitle: space above, slight indent.** 0.75rem between the title and the subtitle, and the subtitle indented 0.25rem. The space needs `.article .title-block__sub`: the subtitle is a `<p>`, and `.article p { margin: 0 0 0.9rem }` outranked the old `margin: 0.4rem 0 0`, so the title and subtitle had been touching. The subtitle's bottom margin is still that rule's 0.9rem. `.title-block__meta`'s own margin is overridden the same way and is left as it renders.

**N-70** · 2026-11-30 · **/dossier drops "I publish as Rajnoor Singh."** The line under the publications, printed when `publishes_as` differs from the page's name, is removed. `publishes_as` still bolds the name in each author list. The `.cv-quiet` rules it was the last user of are deleted from `dossierStyle.css`.

---

## Conventions

- A decision that reverses an earlier one gets a new entry that names the one it replaces; the old entry is not edited.
- Anything switched off but kept in the tree must have an entry in `Issues.md` with a condition for deleting or re-enabling it.
