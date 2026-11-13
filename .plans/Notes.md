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

---

## Conventions

- A decision that reverses an earlier one gets a new entry that names the one it replaces; the old entry is not edited.
- Anything switched off but kept in the tree must have an entry in `Issues.md` with a condition for deleting or re-enabling it.
