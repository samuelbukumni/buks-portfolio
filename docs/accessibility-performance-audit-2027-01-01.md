# Accessibility & Performance Audit — 2027-01-01

- **Repository:** `samuelbukumni/buks-portfolio`
- **Base branch:** `feat/dec-2026-updates` (`41133a6`, immediately after PR #10 motion polish)
- **Audit branch:** `chore/accessibility-performance-audit`
- **Scope:** Accessibility (WCAG 2.2 AA) and web performance audit + small, low-risk fixes only. Design identity, copy, colour system, motion polish, `prefers-reduced-motion` behaviour, contact-form logic, routing, and build/deploy config were preserved untouched.

---

## 1. Baseline Results (Unmodified `feat/dec-2026-updates`)

All baseline checks were executed cleanly after `npm ci` on the unmodified branch before any edits:

| Check | Command | Exit Code | Notes |
| --- | --- | --- | --- |
| Lint | `npm run lint` (`eslint`) | `0` | 0 errors, 0 warnings |
| Unit tests | `npm test` (`node --experimental-strip-types --test tests/*.test.mjs`) | `0` | `6/6` passed (`tests/terminal-engine.test.mjs`) |
| Production build | `npm run build` (`next build` static export) | `0` | `/` `41.4 kB` (`144 kB` First Load JS), `/_not-found` `127 B` (`102 kB`), `/about` `127 B` (`102 kB`); `7/7` static pages, `2/2` export |

### Baseline Live Browser Checks (`out/` served locally via Chromium)

- **Lighthouse Desktop (`snapshot`):** Accessibility `97`, Best Practices `100`, SEO `100` (`42` passed, `2` failed: `label-content-name-mismatch` on 8 buttons, `color-contrast` on scroll-animated/inactive opacity elements).
- **Lighthouse Mobile (`navigation`):** Accessibility `97`, Best Practices `100`, SEO `100` (`62` passed, `2` failed: `label-content-name-mismatch` on 5 buttons, `color-contrast` on scroll-animated/inactive opacity elements).
- **375px Mobile Layout:** `0px` horizontal overflow (`scrollWidth: 375 === innerWidth: 375`) at rest, with Story drawer expanded, and in Build Log Full List mode.

---

## 2. What Was Audited

1. **Semantic landmarks & heading outline:** Verified `<header>`, `<nav>`, `<main id="main">`, `<section aria-labelledby>`, `<aside>`, and `<footer>`, single `<h1>`, heading nesting (`h1` -> `h2` -> `h3` -> `h4`, 0 skipped levels across 58 headings), `<figure>`/`<figcaption>` validity, and `<table>` header semantics.
2. **Alt text & non-text media:** Verified `alt` attributes on all 32 rendered `<img>` elements (informative `alt` for portraits/photos/screenshots, `alt=""` for decorative tool icons paired with visible text), inline SVG `role="img"` / `aria-label` on architecture diagrams, and `aria-hidden="true"` on decorative glyphs/icons.
3. **Accessible names & ARIA patterns:** Audited all links, buttons, form controls, `role="tablist"` / `role="tab"`, `aria-pressed`, `aria-expanded`, `aria-current`, and WCAG 2.5.3 Label in Name conformance.
4. **Keyboard reachability & focus management:** Audited full sequential `Tab` / `Shift+Tab` traversal (checking for keyboard traps and positive `tabindex`), modal focus containment and `Escape` dismissal, hidden drawer/dock `inert` handling, and `:focus-visible` indicator contrast against actual rendered backgrounds.
5. **Colour contrast:** Computed WCAG 2.1/2.2 contrast ratios across all light and dark surfaces (body text, muted text, badges, captions, placeholders, dark editorial bands, ember cards, terminal, and focus rings).
6. **375px mobile & 1440px desktop responsiveness:** Verified zero horizontal overflow (`scrollWidth <= innerWidth`), 44px minimum touch targets, single-row header fit, table scrolling, and visual alignment via local 1440×900 and 375×812 headless Chromium screenshots.
7. **Reduced motion (`prefers-reduced-motion`):** Verified motion polish from PR #10 remains intact under `no-preference` and cleanly suppressed under `reduce`.
8. **Performance & asset audit:** Audited `<img>` intrinsic dimensions vs rendered dimensions (CLS), `loading` / `decoding` / `fetchPriority` attributes, initial resource waterfall (`18` resources, `1020.5 kB` raw uncompressed on local HTTP server), font loading (`next/font/google` self-hosted WOFF2 with `display: "swap"`), static asset file sizes, unused public files, and unused CSS selectors.

---

## 3. Small, Safe Fixes Applied

Every fix below is narrow, low-risk, and preserves existing visuals, copy intent, colour palette, and motion work:

1. **Eliminated terminal input keyboard trap (WCAG 2.1.2, Level A)** — `app/terminal.tsx`
   - Previously `onKeyDown` unconditionally called `e.preventDefault()` on `Tab` (even on empty input or `Shift+Tab`), trapping keyboard users inside `#terminal-input`.
   - Updated handler to intercept `Tab` for autocomplete only when `!e.shiftKey`, `input.trim().length > 0`, and `complete()` returns matches; `Shift+Tab` and empty-input `Tab` now traverse focus normally.

2. **Fixed WCAG 2.5.3 Label in Name violations (Lighthouse `label-content-name-mismatch` -> 0 failures)**
   - `app/terminal.tsx`: Updated shortcut button `aria-label` values to include their visible key labels (`"Tab: Autocomplete"`, `"Ctrl+C: Cancel input"`, `"Ctrl+L: Clear output"`).
   - `app/work-strip.tsx`, `app/work-strip.module.css`: Replaced the outer `<button className={styles.window} aria-label="Pause workbench project strip">` (which hid all 6 project cards from screen readers and mismatched its visible text) with a dedicated semantic `<button type="button" className={styles.pauseHint} aria-pressed={paused}>` ("Pause strip" / "Paused · Resume strip") with a 44px touch target, while keeping click-to-pause on `.window` for pointer users and hiding `.labelSep` alongside `.pauseHint` under `prefers-reduced-motion: reduce`.
   - `app/build-log-photo.tsx`: Replaced invalid `<figcaption>` nested inside `<button>` with `<span className={styles.signatureCaption}>`, marked decorative archival framing header (`.signatureHeader`) `aria-hidden="true"`, removed the overriding `aria-label` on `.signatureTrigger`, and added `<span className="sr-only"> — enlarge photo</span>` so the button's accessible name naturally matches its visible caption and image alt text.

3. **Fixed low-contrast `:focus-visible` outlines on dark surfaces (WCAG 2.4.7 & 1.4.11, Level AA)**
   - `app/build-log.module.css`: Added high-contrast `outline-color: #68ee86` (`11.81:1` on `#181a17`) on `.lessonsBand :focus-visible` and `.closingBand :focus-visible` (previously inherited `--accent: #334b3d` = `1.85:1`), and `outline: 2px solid #f4f2ea` (`16.05:1` on `#161715`) on `.certSecondaryLink:focus-visible` (previously `1.90:1`).
   - `app/globals.css`: Added `outline-color: #68ee86` for `.site-footer a:focus-visible` on `#151816`.

4. **Added Tab focus trapping inside both modal dialogs (WCAG 2.1.2 & 2.4.3)**
   - `app/build-log-photo.tsx` (`SignaturePhotoLightbox`) and `app/build-log.tsx` (Builders Jam certificate modal): Added `Tab` / `Shift+Tab` focus containment within each open dialog's focusable elements while preserving existing initial focus, `Escape` dismissal, and focus restoration.

5. **Improved table, heading, landmark, tablist, dial, and dock semantics (WCAG 1.3.1 & 4.1.2)**
   - `app/build-log.tsx`: Added `<caption className="sr-only">` and `scope="col"` to all `<th>` cells in the Linux Mint post-mortem evidence table (both Deck and Full List views).
   - `app/homepage-narrative.tsx` & `app/build-log.tsx`: Inserted whitespace (`{" "}`) between stacked block heading spans so screen readers announce `"Behind the work."` and `"2026: The Year of Building."` cleanly instead of concatenating adjacent words.
   - `app/site-header.tsx` & `app/build-log.tsx`: Shortened `<nav>` accessible names from `"Primary navigation"` / `"2026 Wrapped chapter navigation"` to `"Primary"` / `"2026 Wrapped chapters"` to avoid redundant `"navigation, navigation"` screen-reader output.
   - `app/build-log.tsx`: Implemented WAI-ARIA roving `tabIndex` and `Home`/`End` navigation on the 2026 Monthly Pulse `role="tablist"`; replaced incomplete `role="tablist"`/`role="tab"` on the 16-item Date Scrubber Strip with `role="group"` + `aria-current="step"`; added `inert={!dockVisible}` and `aria-current="location"` on the floating chapter dock; promoted deck cards to active (`scrollToCard`) on `onFocus` so keyboard users focusing inside an inactive card bring it to full opacity.
   - `app/build-log-dial.tsx`: Added `aria-pressed={lockedTool?.name === tool.name}` on orbital stack dial medallion buttons.

6. **Explicit LCP image fetch prioritization (Performance)**
   - `app/hero-portrait.tsx`: Added `fetchPriority="high"` to the primary above-the-fold hero portrait (`/images/samuel-oguntona.jpg`) and `fetchPriority="low"` to the hidden alternate portrait (`/images/venture-built-solo.jpg`, `114.2 kB`) so it does not compete with LCP during initial load.

### Post-Fix Browser Verification Notes

- **Lighthouse Desktop (`snapshot`) & Mobile (`navigation`):** `label-content-name-mismatch` dropped to **0 failures** (`43/44` passed desktop, `63/64` passed mobile; Best Practices `100`, SEO `100`).
- **Remaining single Lighthouse `color-contrast` warning explained:** Every text/badge/caption colour pair passes WCAG AA at `opacity: 1` (minimum `5.33:1` across the entire palette; status badges are `7.92:1`–`11.21:1`). Lighthouse flags offscreen `.chapterHeader` elements held at `opacity: 0.35` prior to scrolling by CSS scroll-driven `animation-timeline: view()` (`editorialArrive`) and inactive horizontal-deck cards (`.storyCard[data-active="false"]`) intentionally dimmed to `opacity: 0.72`. Motion rules were intentionally not altered.

---

## 4. Remaining Recommendations (Ranked by Impact)

### High Impact
1. **Convert and resize large raster images to WebP/AVIF (Performance / LCP & transfer size)**
   - Because `next.config.ts` uses `output: "export"` with `images: { unoptimized: true }`, raw files in `public/images/` and `public/icons/` are served verbatim at full dimensions:
     - `public/images/builders-jam-2026-certificate.png` (`335.3 kB`, `1600×1236`)
     - `public/images/aws-oau-hangout-1.jpg` (`227.2 kB`, `1400×788`) and `aws-oau-hangout-2.jpg` (`201.1 kB`, `1400×788`)
     - `public/images/nimi1_22.jpg` (`217.3 kB`, `1024×768`), `gdgoau395.jpg` (`195.7 kB`, `1024×682`), `photo_5852573362863937007_y (2).jpg` (`191.7 kB`, `1024×768`)
     - `public/icons/gemini.png` (`60.4 kB`, `512×512` rendered at `18–20px` — resizing to `48×48` WebP/PNG cuts ~58 kB alone)
   - Exporting WebP/AVIF derivatives (or using `<picture>` with responsive widths) would cut total image weight by ~50–70% without changing visual appearance.
2. **Defer mounting the alternate hero portrait until user intent (Performance / initial payload)**
   - `public/images/venture-built-solo.jpg` (`114.2 kB`) sits inside the initial viewport at `opacity: 0`, so browsers fetch it eagerly even with `loading="lazy"`. Deferring mount/prefetch until first hover, focus, or click on the portrait button (or `requestIdleCallback` after load) saves `114.2 kB` from initial page load while preserving the crossfade.

### Medium Impact
3. **Add `Cache-Control` headers for `/images/*` and `/icons/*` in `public/_headers` (Performance / repeat visits)**
   - Currently `public/_headers` sets long-term caching for `/_next/static/*` only. Adding a cache policy (e.g. `public, max-age=604800, stale-while-revalidate=86400`) for `/images/*` and `/icons/*` speeds up repeat visits on Cloudflare. *(Not changed in this PR per deploy-config boundary.)*
4. **Split `app/build-log.tsx` into Server + Client islands (Performance / JS bundle size)**
   - `app/build-log.tsx` is a single ~1,300-line `"use client"` component (driving the `/` page chunk to `41.7 kB` / `144 kB` First Load JS). Moving static narrative chapters (`What I Learned`, `Still Building`) to Server Components and lazy-loading the photo lightbox and certificate modal would trim initial client hydration JS.
5. **Revisit inactive deck card opacity (`0.72`) and scroll-driven header start opacity (`0.35`) (Accessibility / contrast perception)**
   - Raising `.storyCard[data-active="false"]` opacity slightly (e.g. `0.85` instead of `0.72`) would keep adjacent deck cards above `4.5:1` contrast on status badges while preserving depth cues.
6. **Migrate custom modal overlays to native `<dialog>` with `.showModal()` (Accessibility / maintainability)**
   - Native `<dialog>` provides top-layer stacking, automatic background `inert` behaviour, and built-in Escape handling with less custom focus-trap code.

### Low Impact / Hygiene
7. **Prune unused CSS rules in `app/build-log.module.css` (`55.8 kB` uncompressed)**
   - Legacy classes `.stageMedia`, `.mediaPlate`, and `.certMeta` (lines ~1083, ~1573, ~2470) are not referenced in any `.tsx` file. Removing unused styles reduces CSS transfer size.
8. **Clean up non-runtime static files**
   - `public/icons/sources.json` (`0.7 kB`) is copied into `out/icons/sources.json` though only used as provenance documentation (could move to `docs/`).
   - Empty `0`-byte root file `./10000us` (committed in an earlier skills commit) is unused and can be removed in a housekeeping commit.
   - Filenames with spaces/parentheses (`public/images/photo_5852573362863937007_y (2).jpg`) work when percent-encoded, but kebab-case filenames are cleaner and safer as fallback labels.

---

## 5. Manual Checklist for Buks

Run these three short checks against a local preview (`npm run build && npx serve out` or `npm run dev`):

### A. Keyboard-Only Pass (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Arrow`, `Escape`)
- [ ] Press `Tab` from top of page: confirm **"Skip to content"** appears, then header links (`bukssamuel`, `Work`, `Story`, `Wrapped`, `Contact`) show a crisp green focus ring.
- [ ] Tab through Hero CTAs, Hero Portrait toggle (press `Space`/`Enter` to swap portraits), and the workbench **"Pause strip"** button (confirm marquee pauses/resumes).
- [ ] Open **"Uncover the deeper story & stack"** via keyboard and confirm focus moves cleanly into the section without trapped hidden controls when collapsed.
- [ ] Tab into the **Interactive Terminal** input: confirm pressing `Tab` on an empty prompt moves focus forward to **Run** (no keyboard trap), typing `hel` + `Tab` autocompletes `help `, and `Shift+Tab` always moves backward out of the terminal.
- [ ] In **2026 Wrapped**: test **Monthly Pulse** with `ArrowLeft`/`ArrowRight`/`Home`/`End`, test **Story deck** cards (focusing an inactive card promotes it to full opacity), and open both a **Photo Lightbox** and the **Builders Jam Certificate** modal — confirm `Tab` cycles inside the modal, `Escape` closes it, and focus returns to the trigger button.
- [ ] Tab through **Still building** links and **Contact** links/socials and confirm bright high-contrast focus outlines on all dark backgrounds.

### B. 375px Mobile Pass (DevTools Responsive Mode `375 × 812`)
- [ ] Confirm `0px` horizontal page scroll at the top, across Selected Projects, Story (both collapsed and expanded), Terminal, 2026 Wrapped (both **Story deck** and **Full list** modes, including the Linux Mint evidence table), and Contact.
- [ ] Confirm the sticky header fits on a single line (`bukssamuel` + 4 links) without wrapping or clipping.
- [ ] Confirm **"On my workbench · Pause strip"** and **"2026 Wrapped · Build Log"** stack cleanly with comfortable tap spacing.

### C. Reduced-Motion Pass (DevTools Rendering -> `prefers-reduced-motion: reduce`)
- [ ] Reload the page: confirm the dark typing intro curtain is skipped immediately and hero copy/portrait appear at full opacity with no entrance motion.
- [ ] Confirm the workbench strip renders as a static wrapped grid with no horizontal scrolling and no `"Pause strip"` button or stray separator dot.
- [ ] Confirm the 2026 Stack Dial is stationary (no orbital spin), scroll reveals appear immediately without sliding, and the terminal heading (`Go on. Poke around.`) stays static.
