# Progress

Running log of what's done, what's next, decisions made. Updated each session.

## Done — 25 December 2026 (new Writing piece from the archive)

- Added `src/content/writing/james-murphy-punk-funk-scene.md` at James's request: his DJ Mag punk funk feature, from `3. Words/DJmag/interviews/punk funk` (Word file created 1 Feb 2003, so dated 2003 in the text; `date` is the day it was added). Typos and dropped words fixed, nothing cut. No cover image.
- The summary says it was James Murphy's first interview with a British music journalist. James says Murphy told him this himself.
- Test build in a scratch dir: 41 pages, clean. Not committed, not pushed.

- Added `src/content/writing/miss-kittin-interview.md`, from `3. Words/DJmag/interviews/Miss Kittin.doc` (Word file created 17 Mar 2004). Typos fixed; two box-out facts corrected (The Hacker is French, Golden Boy is Swiss). Runs complete, as a linked pair with the piece below, at James's request. No cover image.
- Added `src/content/writing/felix-da-housecat-interview.md`, from `3. Words/DJmag/interviews/Felix Da Housecat.doc` (created 4 May 2004), with the box-outs from the `spell` version. Each piece links to the other at the top. Typos fixed, one word and one box-out line cut for legal and tone reasons. No cover image. Not committed, not pushed.

## Done — 16 December 2026 (overnight launch prep, no decisions taken)

James asked for anything that doesn't need his input. Three commits on `main`, one held on a branch. Nothing pushed; DNS, Cloudflare and Squarespace untouched.

- **Redirects live in the repo** (`ae8ddc8`): `public/_redirects` with the 24 rules from `../redirects-draft.txt` (About, projects, commercial, the three `nbsp` slugs, `/blog/brian-wilson`). Fresh build: 25 rules in `dist/_redirects`, every target page exists.
- **Old blog posts → Writing index, as its own commit** (`757c27c`). This is the recommended answer to open decision 1, not James's answer yet. To let them 404 instead: `git revert 757c27c`.
- **4.2MB image shrunk to 267KB** (`227322d`): All Under One Roof Raving cover re-exported at 1600px (WebP q75), renamed to `public/images/writing/all-under-one-roof-raving/cover.webp`, both references in the article updated, old file removed. Grain and halftone checked by eye.
- **Launch flag flip ready, NOT on main: branch `launch-flags`** (`813410d`). `SHOW_DRAFTS = false`, `NOINDEX_SITE = false`, `draft: false` on all six projects and five commercial sections. Built clean in a scratch dir: 40 pages, robots.txt only disallows `/admin`, no `[DRAFT]` anywhere, sitemap lists 13 project/commercial URLs, noindex only on 404 and /admin. **Awaiting James's go.** To launch: in GitHub Desktop switch to `launch-flags`, merge into `main` (or `git merge launch-flags` on main), push. Kept off main so a routine push of the other commits can't launch the site by accident.
- **Alt text drafted, not applied:** `../ALT-TEXT-REVIEW.md` lists 20 draft descriptions for James to edit in his own voice. Writing index thumbnails stay empty on purpose.
- Fresh build of `main` after these commits: 40 pages, no errors, dist 125MB (was 129MB).

### Still open (16 December)

- Decision 1 (old blog posts): redirect committed as the default, revert if 404 preferred.
- Decision 2 (`public/images/woty/`, 60MB): not deleted, awaiting James.
- Decision 3 (launch date): flip is ready on `launch-flags`.
- Unchanged: three videos without a source, Portraits captions and order, Brighton Source publication names, voice check on the Abi Wade, Aroe and Orbital summaries, the three empty `*nbsp` image folders and `DisplayToggle.astro` stub (safe to delete).
- After launch: try `/wasted/` with a trailing slash; if it 404s, the redirects file needs a second line per rule.

## Done — 9 November 2026 (remaining pages built, open items cleared)

- **Every page on the site now has real content.** A session on 8 November built the last six sections but stopped before testing, committing or logging. Verified it in a fresh build (40 pages, clean), checked the dist output page by page, and committed it (`5153f19`):
  - Projects: Best Before (12 plates, Hope & Ruin exhibition view, statement, two Guardian links via a new `press[]` field), First Dance (9 frames, statement, new summary), Much Like Unrequited Love (8 plates, new summary). Captions follow the house format.
  - Commercial: Live Music (15), Bands (7), Events (21) galleries. Video uses a new `VideoList` component and `videos[]` field: click-to-load facades on `youtube-nocookie.com`, so nothing from YouTube loads until a visitor presses [PLAY]; without JS each poster is a plain YouTube link.
  - Every image in `Website Content/` is now placed in the site (checked by checksum). The homepage hero no longer shows any WOTY placeholder crops.
- Also in that commit, closing items flagged 27 August: card images now 900px renditions and hero 2000px (`lib/resized.ts`) instead of full-size originals; gallery images never upscale a small source (Best Before plates are 670px); [PAUSE]/[PLAY] control on the hero (WCAG 2.2.2), revealed only when autoplay runs; dropdown toggles keep their 16px look but have a 24px hit area (WCAG 2.5.8).
- **Writing filter bar is live.** Real buttons in the Tag look, filter by type and publication, status line reads e.g. "SHOWING 2 OF 23". Options come from the content, so a publication added in the CMS gets its own filter automatically. The bar ships `hidden` and the script reveals it (no dead buttons without JS); the rule is `.filter-bar:not([hidden])` per the documented trap. Tested in headless Chromium.
- **Writing summaries rewritten to length** (all 23, now 91 to 169 chars, were ~220 with a machine-glued pull-quote and ellipsis). The 19 long ones are trimmed back to James's own intro lines; light edits only where the cut lost the point (Brian Wilson, Sea Power, Martin Rossiter, Daft Punk, My Dissertation). **The three placeholders (Abi Wade, Aroe, Orbital) are Claude drafts: James to check the voice.**
- `publication` set only where James's own intro names it: Classic Pop (ABBA), DJ Mag (James Lavelle), Together The People (Brian Wilson), Brighton Source (Daft Punk). The other 19 are blank.
- Sitemap now excludes `/admin/` and any entry with `draft: true`, read straight from frontmatter in `astro.config.mjs`, so clearing a draft flag adds the page on the next build. Today that means no project or commercial pages are listed, since all are still drafts.
- Writing `coverImage` is now editable in the CMS (image widget). `coverImage` and `publication` now treat `''` as unset, the same guard that fixed the 15 August build break.
- Share images (`og:image`) for project and commercial pages are 1200px renditions instead of multi-MB originals.

### Still open (9 November)

- **Launch.** `SHOW_DRAFTS` and `NOINDEX_SITE` are both still `true`, and every project and commercial entry is still `draft: true`. Content is complete, so this is now a decision, not a build task.
- **Video:** three films (Ava McKechnie "Rose Coloured Glasses", Spiegeltent, Laine Brew Co) were uploaded straight to Squarespace and have no source anywhere. They stay in the frontmatter and are skipped on the page until James supplies YouTube/Vimeo links or files.
- **Publications:** most interviews read as Brighton Source cover stories (Foals, Traams, Sea Power, Bat For Lashes, Aroe). Not set without confirmation.
- Portraits still has no captions or order (James's call, 22 August).
- 20 article images still have empty alt text.
- `public/images/woty/` (60MB of placeholder PNGs) is no longer used by any page but still ships in every deploy. Safe to remove once James is happy nothing needs the fallback.
- `New Website/.claude_tmp_dist.tgz` (130MB) is a leftover temp file from the 8 November session, outside the repo. Safe to delete.

## Done — 27 August 2026 (full code review pass)

- Full review of the codebase at James's request: bugs, fragile patterns, accessibility, design-system consistency, plus a dedicated sweep for the `display` vs `[hidden]` trap. Everything below build-tested in one pass (41 pages, clean).
- **The `[hidden]` trap was lurking again, in mirror form.** The sweep found all three `hidden`-toggled elements (`.carousel-slide`, `.hero-slide`, `.dropdown-panel`) correctly guarded against the display side of the trap. But the `:not([hidden])` fix on `.dropdown-panel` raised that selector's specificity to (0,2,0), which silently killed the mobile media query's bare `.dropdown-panel` override (0,1,0): `position: static` and `max-width: none` never applied, so on narrow screens the panel still floated absolutely over the page instead of collapsing inline. Lesson for the log: **any override of a `.dropdown-panel:not([hidden])`-guarded rule must repeat the `:not([hidden])` to match its specificity.** Fixed and confirmed in the bundled CSS.
- **Real crop bug found in the Carousel and exhibition `<Image>`s:** both passed fixed `width` and `height` (1500x1125 / 1200x900). Astro's image service resizes with `fit: cover` when both are set, so any non-4:3 source was being physically cropped to 4:3 at build time, violating the site's no-crop rule. Invisible so far because nearly every source is 4:3, but Portraits has several off-ratio frames including one portrait-orientation photo (7.webp, 1000x1250) that was being centre-cropped to landscape. Removed the `height` prop; Astro infers the correct height per image from the source file. Confirmed in dist: 7.webp now emits at 1500x1875, ratio preserved, correct width/height attributes on every gallery image.
- Catalogue dates (`catalogueDate` in both Writing pages) switched to UTC accessors. YAML dates parse as UTC midnight, so local `getDate()` renders the previous day on any build machine west of UTC. Fine on James's Mac and Cloudflare today, a silent off-by-one-day if a CI runner ever sits in a US region.
- Added `src/pages/404.astro` (DS-styled: tag row, display headline, links back to Projects/Writing/home). `wrangler.jsonc` already declared `not_found_handling: "404-page"` but nothing generated `dist/404.html`, so Cloudflare had no page to serve.
- SEO follow-ups from the 23 August audit, now done:
  - JSON-LD structured data: `Person` on home + About, `Article` (headline, date, author, publication, cover image) on every Writing piece, via a new optional `structuredData` prop on `BaseLayout`.
  - `og:image` now uses each page's own image where one exists: Writing pieces use `coverImage`, project and commercial pages use their first gallery image. Previously everything shared the generic og-default.jpg.
  - Homepage hero `<img>`s now carry `width`/`height` attributes for real-asset slides (placeholder slides can't — plain public/ paths, no metadata — but the frame's fixed CSS height already prevents layout shift there).
- Small behaviour change while wiring the above: hero slides for commercial sections now prefer a real first gallery image over the placeholder map, same rule as project slides — so Portraits shows its own photo instead of a WOTY crop.
- Added `aria-live="polite"` to the project/commercial carousel counter so screen-reader users hear the position change.

### Flagged, not fixed (26-27 August review)

- **Writing meta descriptions:** the 19 long summaries (all ~215-225 chars, machine-truncated with a trailing ellipsis) and the 3 literal "summary to be written" placeholders (Abi Wade, Aroe, Orbital) are both live meta descriptions AND the visible standfirsts on the Writing index. Rewriting them is editorial, in James's voice, so left alone. Worth a CMS pass: aim under ~155 chars.
- **Performance, medium:** `PosterCard` and the homepage hero use `images[0].src.src` — the original full-size asset, not a sharp-resized rendition. The homepage grid + hero load multi-hundred-KB originals where a 600px card image would do. Proper fix is passing `ImageMetadata` through to an `<Image>` in `PosterCard` (schema change ripples to hero slides too). Also: card thumbnails still use the plain JPEG noted 6 August.
- Sitemap includes draft/noindexed pages. Harmless while NOINDEX_SITE is on; ideally filtered before launch.
- Hero autoplay has no explicit pause control (WCAG 2.2.2 wants one for auto-advancing content; prev/next does stop it permanently, which is arguably enough). A small [PAUSE] toggle in the controls row would settle it.
- Carousel arrow-key handler is document-level and assumes one carousel per page — true today, will double-fire if a second carousel ever lands on one page.
- All 20 migrated article images have empty alt text (`![]()`), fine for decorative use but thin for photo-led journalism; footer year is frozen at build time (fine while deploys are frequent); dropdown toggle buttons are 16px, under the 24px WCAG 2.5.8 minimum target size.

### Open questions for James (27 August)

- Plate captions say "29mm x 38mm" (Made Beds, Unmade Beds). Millimetres would be postage-stamp size — should these read 29cm x 38cm? Taken from supplied text, so not changed.
- `PosterCard` title uses a soft blurred text-shadow (24px) for legibility over photos — technically against the DS's "no shadows except the flat offset token" rule, but ported from DS core, so presumed sanctioned. Confirm or swap for the flat token.
- Instagram links (footer, About) show "↗" but open in the same tab — add `target="_blank"`, or drop the arrow?

## Done — 27 August 2026 (Fable review follow-up)

- James ran a Fable code review pass (commit `948065b`): verified the claims rather than taking the summary at face value — checked the actual diff on each fix and confirmed the crop bug fix against real pixel dimensions (Portraits image 7, a 1000x1250 portrait-orientation source, now builds at 1500x1875, same ratio, instead of being centre-cropped to 4:3). Everything checked out.
- Answered Fable's three open questions and applied them: Made Beds/Unmade Beds print captions changed from `29mm x 38mm` to `29cm x 38cm` (mm was postage-stamp size); PosterCard's blurred title text-shadow swapped for the flat `--shadow-paper` token, in line with the DS's own no-blur rule; Instagram footer link now opens in a new tab (`target="_blank"`) to match the up-arrow glyph.
- Still open: the two bigger calls (kill the nav dropdowns vs fix their ergonomics; drop the autoplaying hero and project carousel for static/scroll alternatives). James is coming back to those.

## Done — 23 August 2026 (dropdown toggle icon)

- Swapped the `+`/`−` dropdown toggle for a chevron (`▾` closed, `▴` open). James asked whether `+` was good practice for a nav dropdown — it's not the strongest choice: plus/minus reads as "expand this accordion/FAQ in place" to most people, not "reveal a navigation menu". A chevron is the convention almost everyone has already learned from mega-menus elsewhere on the web. Same button, same click behaviour, just a clearer symbol. Build tested, confirmed in the bundled script.

## Done — 23 August 2026 (nav dropdowns, third fix — stuck open)

- Title colour and panel design were both fixed, but James then found both dropdowns getting stuck open with no way to close them. Cause: this build already hit this exact bug once with the carousel/hero slides — author CSS setting `display` always beats the browser's own `[hidden] { display: none }`, regardless of specificity. The defensive `display: block` added to `.dropdown-panel` in the previous fix meant the JS's `panel.hidden = true` was still setting the attribute correctly, but the CSS no longer cared about it, so nothing ever actually hid. Scoped the rule to `.dropdown-panel:not([hidden])`, matching the pattern already used for `.carousel-slide` and `.hero-slide`. Build tested, confirmed `:not([hidden])` present in the bundled CSS.

## Done — 23 August 2026 (nav dropdowns, second fix)

- James's screenshot showed two real problems, not one: project/category titles were rendering invisible (dark text on the dark panel), and the panel looked "overpowering". Root cause of the invisible text: `nav a { color: ink-1 }` is scoped to this component, and Astro's scoping attribute gets appended to every selector segment — so `nav[data-cid] a[data-cid]` ended up MORE specific than the dropdown's own single-class colour rule, silently winning and forcing dark text onto a dark background. Fixed by setting colour explicitly on `.dropdown-panel a` so it can't lose that fight regardless of what else targets `nav a` in future.
- Separately, swapped the panel off the `.inverse` dark surface (documented in `global.css` as being for full-bleed poster moments, not a small nav list — using it here is what made it feel heavy) onto a quiet `--paper-2` background with a hairline border and the flat `--shadow-paper` token for a touch of lift.
- Also removed hover-to-open entirely — click only now, via the `[+]` toggle. Fast mouse movement between the two adjacent hover targets was the likely cause of both panels appearing open and overlapping at once; a click is unambiguous and removes that whole class of race condition.
- Build tested, confirmed in the bundled CSS: no `.inverse` on either panel, `background: var(--paper-2)`, explicit `color: var(--ink-2)` on dropdown links, and no `mouseenter`/`mouseleave` left in the bundled script.

## Done — 23 August 2026 (exhibition views split out of the carousel)

- Wasted On The Young's exhibition views were merged straight into the top plates carousel — James now has 5 of them (3 new, added to `src/assets/images/wasted-on-the-young/exhibition/`) and didn't want them mixed in with the actual artwork plates. Gave them their own static grid section instead, placed after the body text: `auto-fit, minmax(260px, 1fr)` columns so it reflows cleanly (3+2 on desktop, single column on narrow screens), same no-crop rule as the rest of the site (`width: 100%; height: auto`, never `object-fit: cover`). Top carousel is back to plates only (15 images). Placeholder caption on the 3 new images matches the existing two ("Exhibition view, Disclosive group show, CCA, Brighton") — needs confirming if any are from a different show. Build tested, confirmed carousel count is 15/15 and the grid shows all 5 with a `[05]` count badge.

## Done — 23 August 2026 (nav dropdowns, fixed)

- James caught the dropdowns rendering as a squeezed, overflowing horizontal mess instead of a stacked list. Cause: the top nav bar's `nav ul { display: flex; ... }` rule was a plain descendant selector, so it also matched the nested dropdown `<ul>` panels and flexed them into a row, overflowing past the panel's own black background onto the page behind. Renamed the top-level list to `.nav-list` and switched the CSS to that class instead of `nav ul`, and pinned `.dropdown-panel` to `display: block` explicitly so a future ancestor rule can't do this again. Build tested, confirmed in the bundled CSS.

## Done — 23 August 2026 (nav dropdowns)

- Projects and Commercial nav items now open a dropdown listing their actual pages (project titles + years, commercial category names), pulled live from the content collections and sorted by `order` — never needs manual updating as sections are added. The nav label itself still links to the section index as before; a separate small `[+]` toggle beside it opens the list. Reused the existing `.inverse` DS surface (flat dark panel, no shadow/blur) rather than inventing a new one. Opens on hover for pointer devices, click-toggles for touch/keyboard, closes on Escape or a click outside. Collapses to an inline block on narrow screens instead of floating. Build tested, confirmed both dropdowns list the right pages in the right order and the toggle script is present in the bundle.

## Done — 23 August 2026 (SEO audit, critical fixes)

- Ran a full SEO audit of the site as built so far. Fixed the four critical issues found:
  - `og-default.jpg` didn't exist — every page without its own cover image (home, about, both index pages) was link-previewing with a broken image. Generated one from the Wasted On The Young hero photo (`woty-01-suit-bottle.png`, centre-cropped to 1200x630) as a placeholder until James has a proper social-share image.
  - The Workers preview URL was fully indexable with no `robots.txt` and no noindex anywhere — real risk of Google indexing `website.jameswilliamkendall.workers.dev` as a separate, duplicate site once the real domain goes live. Added `NOINDEX_SITE` flag to `lib/flags.ts` (on by default), which adds a sitewide `<meta name="robots" content="noindex, nofollow">` in `BaseLayout.astro` and a `robots.txt` endpoint (`src/pages/robots.txt.ts`) that disallows everything while it's on. Flip to `false` once james-kendall.co.uk is live and pointed here — same pattern as `SHOW_DRAFTS`.
  - Added a `noindex` prop to `BaseLayout` wired to each collection's `draft` field on project/commercial/writing single pages, so once `NOINDEX_SITE` is off, individual unfinished pages (e.g. Best Before's "Project description goes here." placeholder) still won't get indexed until their `draft` flag is cleared.
  - Homepage had zero heading tags — not even an h1. Added a visually-hidden h1 (`James Kendall — Photographer & Writer, Brighton`, using a new `.sr-only` utility class in `global.css`) plus a proper page title and meta description; previously it inherited the generic sitewide default.
- Build tested: confirmed `og-default.jpg` present in `dist`, `robots.txt` outputs `Disallow: /`, homepage has the h1/title/description, and a draft project page (`best-before`) carries the noindex meta tag.
- Remaining SEO items from the audit, not yet actioned: writing article meta descriptions over ~160 characters will get truncated by Google (several run 200+); 3 migrated writing articles still have literal "summary to be written" placeholder text as their live meta description; no structured data (Person/Article JSON-LD) anywhere; homepage hero uses plain `<img>` with no width/height (minor layout-shift risk). Flagged for a follow-up pass.

## Done — 22 August 2026 (carousel scroll jump, take two)

- The scroll-pin fix below wasn't enough on its own — James confirmed it was still jumping to the top after the fix had been live 5-10 minutes. Re-diagnosed: the real problem was structural, not just a scroll-anchoring quirk to patch around in JS. `.carousel-frame` had no fixed height at all, so it sized itself to whatever the current slide's image rendered at — different photos (different orientations) genuinely produced different frame heights, which shifted the whole page below the carousel on every slide change. No JS pin can fully paper over an actual layout shift. Fixed properly in `Carousel.astro`: gave `.carousel-frame` an explicit fixed `height: clamp(360px, 78vh, 800px)` that never varies between slides, added `align-items: center` to vertically centre shorter images within it, kept `overflow: hidden` as a safety net for a rare long two-line caption, and trimmed the image's own `max-height` to `clamp(300px, 66vh, 680px)` so there's always headroom left for the caption inside the fixed frame. Kept the earlier JS scroll-pin and `overflow-anchor: none` in place as belt and braces. Build tested, confirmed `height:clamp(360px,78vh,800px)` present in the bundled CSS on both a project page and Portraits.

## Done — 22 August 2026 (carousel scroll jump)

- Clicking prev/next in a project or commercial gallery was resetting scroll to the top of the page. Cause: since the carousel frame now shrink-wraps to each image's own rendered size (the no-crop fix), different photos have different heights, so swapping slides shifts everything below the fold — and the browser's scroll anchoring doesn't cope well with the anchored element itself being hidden and swapped, occasionally yanking scroll position to the top. Fixed in `Carousel.astro`'s `show()`: captures `window.scrollY` before the swap and pins it straight back after (both synchronously and again on the next frame, belt and braces), plus `overflow-anchor: none` on `.carousel` to stop the browser trying to anchor there at all. Doesn't affect the homepage hero, which uses a fixed-height box and never had this problem. Build tested, confirmed the pin logic in the bundled script.

## Done — 22 August 2026 (Portraits, first commercial page)

- Extracted the project page's carousel (markup, CSS, script) into a shared `src/components/Carousel.astro` — this was about to become a third near-identical copy once commercial pages needed one too, so pulled it out rather than duplicating again. Same no-crop shrink-wrap behaviour as before, same `:not([hidden])` fix. Project page now just calls `<Carousel images={carouselImages} fallbackCaption={...} />`; behaviour unchanged, confirmed via build test.
- Added an `images[]` gallery field to the commercial schema (same shape as projects: `src`, optional `caption`, optional `focus`) and wired the Carousel into the commercial category page template, shown only when a category has images.
- Built out Portraits with real content: 16 photos from `Website Content/portraits/` copied to `src/assets/images/portraits/`. No captions and no body text per James's instruction ("no text required, I'll add captions and set an order later") — confirmed the build renders zero caption elements rather than filler text. Left `draft: true`. The other 4 commercial categories (Live Music, Bands, Events, Video) are untouched, still empty.

## Done — 22 August 2026

- James wants the homepage hero specifically to stay full-bleed and cropped for impact — the "don't crop" fix was right for the project galleries but not what he wanted on the homepage. Reverted the hero back to `object-fit: cover`, full width/height, tag positioned against the full-bleed frame again. Kept the original aspect-ratio-cap fix for the actual bug this whole thread started from: `height: min(max(clamp(420px, 84vh, 900px), 56.25vw), 1000px)` still stops the box getting shorter than 16:9 on a wide monitor, so it won't crop bottoms off the way it did originally. Project carousels/plates are untouched — still shrink-wrapped, no crop, captions aligned to the image. Build tested, confirmed `object-fit:cover` back on the homepage and `contain`-style shrink-wrap unchanged on project pages.

- Built out Made Beds with real content: 9 plates from `Website Content/Made Beds/` copied to `src/assets/images/made-beds/`, same gallery/carousel pattern as Unmade Beds and Wasted On The Young, Hahnemühle Photorag captions per James's text. Added a new `companionProject` field to the projects schema (a project slug, e.g. Made Beds <-> Unmade Beds) and a matching "Companion Project" callout on the project page template (same MetaLine + big link pattern the Writing page already uses for its "Related Project" block) — set on both Made Beds and Unmade Beds so each links to the other. Left `draft: true`, matching the other real-but-unlaunched projects. Build tested, confirmed both pages link to each other and all 9 plates render.

## Done — 21 August 2026

- Arrow-key navigation on both carousels (project galleries, homepage hero) now listens on the whole document instead of just the carousel element — works the moment you land on the page, no need to click into the carousel first. Skips while focus is in a form field. Build tested, confirmed present in both the homepage and a project page's bundled script.

- First attempt at the "wide browser crops the bottom off images" problem was an aspect-ratio-capped `object-fit: cover` box. James tried it and didn't want cropping at all, at any width. Replaced with `object-fit: contain` everywhere images sit in a fixed box (homepage hero, project carousel, project placeholder plate) — the whole photo is always visible, letterboxed with `background: var(--paper-1)` filling any gap so it blends with the page rather than showing a hard edge.
- That fix introduced a new problem: captions, controls and the homepage tag were still positioned against the old fixed box, so once `contain` could make the visible image narrower than its box, the text no longer lined up with it. Restructured both carousels so the box shrink-wraps to the image's actual rendered size instead of a fixed ratio (`width: auto; height: auto; max-height: ...`), centred as a group, with the caption moved inside each slide so it shares the same left edge as the photo above it. Homepage hero tag is now positioned relative to the shrink-wrapped image link, not the full-bleed frame, so it sits on the actual photo corner. Project carousel controls are now a compact centred cluster rather than a full-width bar. Caught and fixed a real bug along the way: adding `display: flex` directly on `.hero-slide`/`.carousel-slide` would have overridden the browser's own `[hidden] { display: none }` rule (author CSS beats the user-agent stylesheet regardless of specificity), which would have shown every slide stacked at once — scoped the flex rules to `:not([hidden])` instead. Build tested, confirmed only one slide unhidden at a time and all captions present per-slide.
- Rehosted the 20 downloadable images from `Website Content/WRITING PAGE IMAGES/` into `public/images/writing/<slug>/`, replacing the `<!-- TODO -->` Squarespace hotlinks with local `.webp` paths across the migrated articles. `my-dissertation.md` still hotlinks to Squarespace (no screenshot supplied yet — see below).
- Set all 23 Writing articles from `draft: true` to `draft: false` (James's "set them all to published" call).
- Added `coverImage` to the `writing` schema and backfilled it on 20/23 articles (first image found in the body). `abi-wade-interview.md`, `aroe-interview.md`, `orbital-interview.md` have no images at all, so no `coverImage`.
- Made the Writing index page visual: each list entry now shows a 120px thumbnail (`entry-thumb`) next to the title/summary, pulled from `coverImage`. The 3 image-less articles get a plain hairline-bordered placeholder box instead of a broken image. Build tested clean (39 pages, no schema errors).
- Explained the GitHub 500 "unicorn" error James hit generating a PAT — confirmed via search as a genuine GitHub-wide outage that day, not a config issue. No action needed, just retry later.

- Replaced the placeholder `my-dissertation.md` with the real essay content ("The Rejection, & Return, of Beauty in Representations of Ukraine"), pasted from James as a Squarespace code block. Retitled the piece (was "My Dissertation"), stripped the duplicate h1/byline (the page template already renders the title), converted all 30 footnote hover-tooltips into plain superscript anchors linking to a Notes section, kept the Notes and collapsible Bibliography as native HTML (`<ol>` / `<details>`), and rebuilt all of it with DS tokens (Anton/Archivo/Plex Mono, signal-red accent, hairline borders) instead of the original Squarespace CSS (Georgia serif, hardcoded hex, JS hover tooltips — the JS was also broken, empty forEach callbacks). No cover image supplied for this one, so it shows the same hairline placeholder box as the 3 other image-less articles. Build tested clean.

- Fixed My Dissertation's date to 2022-09-01 (James confirmed written September 2022).
- Rebuilt the homepage hero as a full-bleed autoplaying carousel — one slide per project + one per commercial section (11 total, interleaved), each tagged `[PROJECT]`/`[COMMERCIAL]` with its title and linking out to that section. Autoplay every 5.5s, permanently stops on first manual prev/next/arrow-key use, skips entirely if `prefers-reduced-motion`. Name/tagline sit in a flat dark panel overlaid top-right (no gradients/blur, per the DS's flat-poster rule); each slide's tag is a flat paper sticker bottom-left. Old poster hero (title lockup, single fixed image, NEW sticker) is gone; the standfirst paragraph and project grid stay below as before. Uses the same real-image-then-placeholder fallback the grid already used, so most slides are still Wasted On The Young placeholder crops until the other 5 projects and all 5 commercial sections get real photos.

- Removed the homepage carousel's name/tagline overlay panel (James wanted the image itself unobstructed). Slides now show image + tag only, controls unchanged.
- My Dissertation: footnote numbers and their ↩ back-links now have `scroll-margin-top: 90px` so jumping to them lands below the sticky nav instead of underneath it. Bibliography changed from a click-to-expand `<details>` to a permanently visible section (same heading style as Notes, still with a hairline top border for separation).

- Built out Unmade Beds with real content, same pattern as Wasted On The Young: 13 plates copied from `Website Content/Unmade Beds/` into `src/assets/images/unmade-beds/`, added to the `images[]` gallery (auto-carousel), captions following WOTY's "Untitled NN, [project], [years], 29mm x 38mm, Giclée print on [paper]" format with Hahnemühle Photorag per James's text. Summary and body copy taken from James's supplied text. No exhibition views or documents for this one yet. Left `draft: true`, matching WOTY's own still-draft state. Build tested clean, real photos confirmed rendering (no placeholder sticker).

### Still open

- `coverImage` isn't in `public/admin/config.yml` yet, so it's not editable via the CMS UI. Add it once James wants to swap thumbnails himself.
- Writing filter bar (type/publication tags) is static — no click-to-filter wired up yet.
- Homepage carousel will look much better once real photos exist for the other 4 remaining projects and any commercial section — Unmade Beds is now real, but Best Before, First Dance, Made Beds and Much Like Unrequited Love are still placeholder crops of Wasted On The Young.

## Done — 17 August 2026 (Squarespace Writing migration)

- James uploaded a fresh export (`Squarespace-Wordpress-Export-08-17-2026.xml`). Found three content buckets inside: `writing` (23 items, matches the site's IA directly), `blog` (42 older items, different old URL, not currently part of the IA), `blog-forte` (4 items + several `-forte` pages, unrelated leftover from a different old project).
- James's call: migrate `writing` only, all 22 (excluding the one already hand-migrated) come in as `draft: true` regardless of their old Squarespace status, for review via the CMS at his own pace.
- Built `scripts/migrate-writing.py` — parses the WXR export properly (XML-aware, not regex), converts Squarespace's HTML to clean markdown, writes frontmatter matching the schema. Reusable if the `blog` bucket ever gets migrated too.
- Cleaned up three slugs that inherited a literal `nbsp` artifact from Squarespace (`caroline-lucas-interviewnbsp` → `caroline-lucas-interview`, same for the-wytches and traams).
- Build verified clean: 39 pages, zero schema errors.

### Known gap — needs resolving before mid-September

All 20 images referenced in the migrated articles are still hotlinked to `images.squarespace-cdn.com` — this sandbox can't reach that domain (network egress restrictions), so downloads failed for every one. Each is marked with a `<!-- TODO -->` comment in its markdown file. **These will break once the Squarespace subscription lapses.** Options: James downloads them via his own browser (not sandboxed) and drops them somewhere I can pick up, or we revisit closer to the domain cutover. Listed here so it doesn't get missed.

### Also flagged, not fixed

- `my-dissertation.md` migrated with almost no body — the original Squarespace post was just a cover image, likely meant to link out to an actual dissertation PDF that was never captured in the export. Same pattern as the Research Dossier PDF link on Wasted On The Young; James has the actual file if he wants it added the same way.
- Several articles' `date` reflects when they were added to Squarespace, not necessarily first publication (e.g. Caroline Lucas interview body text says "AUGUST 19, 2013" but `wp:post_date` was 2018). Left as-is; worth a look if publication dates matter for these.
- `summary` fields are auto-generated from Squarespace excerpts and occasionally read a little rough (missing space where an HTML tag was stripped). Worth a skim via the CMS rather than trusting them as final.

## Done — 15 August 2026, later (first CMS-triggered build break, fixed)

- James used the CMS for real: edited "All Under One Roof Raving" with the full essay body and an inline image. Confirmed the CMS → GitHub → Cloudflare pipeline works exactly as designed, no extra glue needed — the Writing page already reads the same files the CMS edits.
- Site went stale for ~15 minutes. Cause: Sveltia writes `''` (empty string) for a blank optional field rather than omitting it. `externalUrl: z.string().url().optional()` rejects `''` outright, so the build crashed at the content-sync step the moment External URL was left blank in the CMS. Site stayed on the last successful deploy the whole time — nothing was down, just stuck.
- Diagnosed via Cloudflare's Deployments tab (build log showed `InvalidContentEntryDataError... externalUrl: Invalid url`), confirmed the exact cause, fixed the schema to treat `''` as unset before validating.
- Also: James's GitHub commit (via CMS) went straight to `origin/main`, bypassing his local GitHub Desktop clone entirely — different from every previous change, which went local commit → GitHub Desktop push. Had to `git fetch` + fast-forward pull before making the fix, to avoid diverging history.
- Fix committed locally, needs a GitHub Desktop push (no stored push token in this session, by design).
- Worth watching: any other CMS-editable field with `.url()` or similar strict validation could hit the same failure mode. Only `externalUrl` exists today; revisit if more fields like it get added.

## Done — 15 August 2026 (Sveltia CMS for Writing)

- Live at `/admin` once pushed and deployed. Sveltia CMS, git-based, free, no extra hosting.
- Auth: personal access token (checked Sveltia's own docs — for a single-user GitHub backend, this is their recommended method, no Cloudflare Worker or OAuth app needed. Originally asked for the Worker route; corrected course once the docs made clear it was unnecessary complexity for one user).
- Writing collection only for v1: title, date, type, publication, externalUrl, relatedProject, summary, draft, body — matches `src/content/config.ts` exactly.
- Projects/Commercial not in the CMS yet — deliberately held back. Those files have nested image galleries that need careful field mapping first, to avoid the CMS overwriting that data on save. Add later, one collection at a time, same pattern.
- CMS-uploaded images go to `public/images/writing` (plain static files, not through the sharp pipeline). Fine for inline article images, not for the same treatment as project photography.
- Committed locally, not yet pushed.

### To log in

1. Push via GitHub Desktop, wait for Cloudflare to redeploy.
2. Go to `<site>/admin`.
3. Click "Sign In with Token". It links straight to GitHub's token creation page with the right permissions pre-selected.
4. Generate the token, paste it back into the CMS prompt.

## Done — 11 August 2026 (Research Dossier PDF link)

- New reusable schema field: `documents[]` (label + url) on the projects collection, for supplementary PDFs (dossiers, press packs). Served as static files from `public/documents/<slug>/`.
- WOTY's Research Dossier PDF (15MB) added, linked from the Related Writing section, opens in a new tab.
- Committed locally, not yet pushed.

## Done — 6 August 2026, later (hero carousel)

- James's call: replace the static grid + exhibition views sections with a single carousel in the hero spread, all plates and exhibition views in one place. Manual navigation only (prev/next + arrow keys), no autoplay — matches the poster system's static, editorial feel.
- Applies to any project with real `images`/`exhibitionViews` data. Projects still on the placeholder fall back to the old single static image, unaffected.
- Fixed a script placement bug during build testing: the `<script>` was rendering after `</html>` instead of inside `<body>`. Caught it, moved it inside `BaseLayout`, verified in the built HTML before committing.
- Committed locally, not yet pushed.

## Done — 6 August 2026 (Cloudflare live, first real content migrated)

- Cloudflare deploy sorted. Cloudflare's moved static sites onto the Workers static-assets path rather than classic Pages, needed one new file, `wrangler.jsonc` (name, compatibility_date, assets directory `./dist`). Live at https://website.jameswilliamkendall.workers.dev.
- Detour: GitHub Desktop had cloned a second, separate copy of the repo into `Documents/GitHub/website`, which is why it kept showing stale state. Fixed by removing that entry from GitHub Desktop and re-adding the real folder (`Claude Cowork/.../New Website/site`) via Add Local Repository.
- First real content migrated: **Wasted On The Young**. James dropped the source material into `New Website/Website Content/Wested On The Young/` (15 plate images, 2 exhibition view photos, TEXT.md with the project statement).
- Schema change: `projects` collection now supports `images[]` and `exhibitionViews[]` arrays (via Astro's `image()` helper, so they get the sharp build pipeline automatically), plus an optional `videoUrl` for later. Old `coverImage` string field kept for the five projects not yet migrated.
- Project detail page rebuilt: real hero image, full plate gallery grid below the text, separate exhibition views section. Falls back to the old single-placeholder logic automatically for anything without real images yet.
- Home and Projects index cards updated to show WOTY's real cover photo instead of the placeholder.
- Build verified clean: 17 pages, all 17 real images processed (avg. ~75% file size reduction to WebP).
- Video not embedded yet — James said the book video is still to come, `videoUrl` field is ready for it.
- Committed locally (`git log`: "Real gallery support: Wasted On The Young content migration"), not yet pushed — James needs to push via GitHub Desktop next session.

### Open question for James

- TEXT.md gives the plate caption as "2022-2023" but the frontmatter elsewhere (and the existing project summary) says "2022–2024". Used 2022–2024 across all 15 captions for consistency with the rest of the site. Confirm this is right, or say which years are correct.
- Small cosmetic gap: the small thumbnail on the homepage/Projects grid card uses the plain JPEG rather than the compressed WebP version (the full gallery and hero do use WebP correctly). Works fine, just not optimised. Low priority, can fix later.

## Done — 5 August 2026, later (git repo live)

- `git init` done in `site/`, first commit made: 52 files, message "Initial commit: Astro poster-system site", branch `main`.
- Trap hit and fixed: the mount blocks file deletion by design (data-safety guard). A failed first `git init` left a stuck `.git/index.lock` that even `rm -rf` couldn't clear. Fixed by calling `allow_cowork_file_delete` with the VM path (`/sessions/.../mnt/New Website/site/.git/index.lock`), not the Mac-facing path, which unblocked deletion for the New Website folder. Re-ran `git init` clean after.
- Pushed to GitHub: github.com/thejameskendall/website, branch `main` tracking `origin/main`. Used a fine-grained PAT for the one-time push, then stripped it from `.git/config` (verified clean, no token stored on disk).
- Decided: GitHub Desktop, installed and signed in on James's Mac. Token from the one-time push was revoked on GitHub. Add the `site` folder as a local repo in GitHub Desktop (File → Add Local Repository) to pick up day-to-day pushes from here on.
- Next: connect Cloudflare Pages to the GitHub repo (build command `npm run build`, output `dist`).

## Done — 5 August 2026 (services plan, deadline confirmed)

- Squarespace contract ends **mid-September 2026** — this is the hard deadline for going live.
- Full services plan agreed: GitHub (free, code + history) → Cloudflare Pages (free, hosting + build) → Cloudflare Registrar (domain transfer, ~£5/yr, replaces Squarespace's ~£20/yr) → Cloudflare Web Analytics (free). No database, no members area carried over.
- CMS decision: **Sveltia CMS**, a free git-based admin UI mounted at `/admin`. Logs in via GitHub, edits markdown + uploads images, commits straight to the repo. No separate hosting or monthly cost. Add this after the core site is live and deployed, not before.
- Domain: transfer james-kendall.co.uk to Cloudflare Registrar rather than just repointing DNS. Free .co.uk transfer via IPS tag change at Squarespace, 60-day lock afterwards before it could move again.
- Full plain-language git/GitHub/Cloudflare/domain walkthrough written to `../GIT-GITHUB-SETUP.md`, with a timeline working back from the mid-September deadline.
- Next physical step: create GitHub account, then git init the repo (James can do the commands himself or have Claude run them in-session).

## Done — 5 July 2026, evening (poster system remake)

- Full remake on the **James Kendall Design System** (`1. Projects/Design System/`): paper/ink/signal-red, Anton display type, Archivo body, IBM Plex Mono metadata, Tinos captions, Permanent Marker scrawl. All self-hosted via @fontsource.
- v1 warm-white build backed up to `../site-v1-warm-white/` (source + its DESIGN-SPEC). DESIGN-SPEC.md rewritten as v2.
- Display toggle dropped (James, 5 July). `DisplayToggle.astro` stubbed — sandbox can't delete files; safe to remove manually.
- DS core components ported to `src/components/ds/`: Tag, Sticker, MetaLine, PosterCard, ButtonLink.
- Chrome: Anton wordmark left, bracketed mono nav right (locked IA), sticky hairline header; MetaLine footer.
- All pages remade per the DS website kit: poster hero home (headline over photo, multiply blend), PosterCard grids, project detail with tag row + image spread + enquire mailto, writing index with catalogue dates and static filter bar, about with bordered Get in touch box. RelatedStrip restyled.
- `src/lib/flags.ts` — `SHOW_DRAFTS = true`: drafts render tagged [DRAFT] so the design is visible pre-migration. **Flip to false before launch.**
- Placeholder images: nine real WOTY photographs in `public/images/woty/` (60MB PNGs, unoptimised — replaced by the sharp pipeline during content migration). Mapping in `src/lib/placeholders.ts`.
- Build verified: 17 pages, five font families in dist, tokens confirmed, zero toggle references.

## Done — 5 July 2026, afternoon (v1 design spike + build pass one — superseded by remake)

- Design spike decisions locked, recorded in `../DESIGN-SPEC.md`: Fraunces + Inter, warm white #faf7f2, four-mode display toggle (T cycles), Inter Black wordmark, related strip (within collection for v1), captions below images.
- `src/styles/tokens.css` — token single source of truth, mode palettes on `data-mode`.
- `src/styles/global.css` rewritten to spec (type scale, eyebrow/caption/standfirst classes, 1400px container, section-break rule).
- Fonts self-hosted: `@fontsource-variable/fraunces` + `@fontsource-variable/inter`, imported in BaseLayout. Google Fonts CDN gone from the real build.
- BaseLayout: pre-paint inline script restores display mode from localStorage, else system preferences (prefers-color-scheme, prefers-contrast).
- Nav rebuilt: three-part grid, links left, Inter 900 wordmark centre, icons + DisplayToggle right. Collapses to two rows under 720px.
- New components: `DisplayToggle.astro` (click or T, persists, syncs aria-label), `RelatedStrip.astro` (presentational, max three items, pages pass pre-selected same-collection siblings).
- Build verified clean: 5 pages, tokens/fonts/toggle all confirmed in dist output.

### Sandbox build note (Claude sessions only)

The Cowork sandbox cannot delete files created by earlier sessions, which breaks
`astro build` in place (vite cache, `.astro`, `dist` all delete files). Workaround:
rsync source to `/tmp/site-build` (excluding `node_modules`, `dist`, `.astro`),
symlink `node_modules`, build there:

    rsync -a --delete --exclude node_modules --exclude dist --exclude .astro --exclude .vite "$SITE/" /tmp/site-build/
    ln -sfn "$SITE/node_modules" /tmp/site-build/node_modules
    cd /tmp/site-build && VITE_CACHE_DIR=/tmp/vite-cache npm run build

`astro.config.mjs` also gained optional `VITE_CACHE_DIR` / `ASTRO_OUT_DIR` env
overrides. Both are unset on James's machine, so local builds are unaffected.

## Done — 17/18 April 2026 (scaffold)

- Local dev confirmed working (`npm run dev`, Astro serving on localhost). 17 April 2026.
- Astro 5 scaffold in `site/`
- Content collections configured: projects, commercial, writing
- Pages: home, about, projects (index + dynamic slug), commercial (index + dynamic slug), writing (index + dynamic slug)
- Nav + Footer components
- Placeholder CSS (cream bg, serif headings, generous whitespace)
- About page populated verbatim from `Bio.md` — biography, clients, exhibitions, awards, education, books
- 6 project stubs (all marked draft) with real titles, years and ordering
- 5 commercial category stubs (Portraits, Live Music, Bands, Events, Video)
- 1 writing stub: "All Under One Roof Raving" linked to Wasted On The Young
- Sitemap integration
- OG meta, canonical URLs, skip link, AA-friendly defaults

## Next

1. GitHub account + git init + Cloudflare Pages connection (see `../GIT-GITHUB-SETUP.md`) — start this week, deadline mid-September.
2. James reviews the remake in the browser (`npm install` then `npm run dev`).
3. Content migration from the Squarespace export; real images per project via sharp pipeline (`src/assets/images/<project-slug>/`), replace the WOTY placeholder mapping.
4. Wire up the writing filter bar (static tags currently).
5. Flip `SHOW_DRAFTS` to false as content goes live per section.
6. Domain transfer to Cloudflare Registrar — start early September, before the deadline, to allow for propagation.
7. Add Sveltia CMS admin panel once the core site is deployed.
8. Analytics choice at launch week: confirmed Cloudflare Web Analytics (free, already in the services plan).

## Decisions

- Framework: Astro 5 + content collections + glob loader.
- Hosting: Cloudflare Pages.
- Images: local, build-time optimisation via sharp. Originals kept outside the repo (`Photography Research/` folder).
- Nav order: Projects, Commercial, Writing, About. Matches current site, minus "+" glyphs.
- Commercial sub-nav: Portraits, Live Music, Bands, Events, Video (video stays inside Commercial).
- Writing: single bucket, no separate notebook.
- Contact: mailto only. jameswilliamkendall@gmail.com.
- Domain: james-kendall.co.uk stays.
- Analytics: deferred to launch week.
- Draft flag on everything until reviewed.

## Open questions

- Reference sites beyond Paul Graham Photography?
- Typography: current wordmark is close to Optima. Keep, or specify a replacement during design spike?
- CSV or script for Squarespace export conversion to Markdown — handle during content migration phase.
