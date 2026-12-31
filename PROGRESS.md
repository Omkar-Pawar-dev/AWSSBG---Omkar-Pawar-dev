# AWS SBG @ RMDSTIC — Build Progress

> Internal handover log kept on `dev` (excluded from public `main` on promotion).

## Standing Policies
- **Branching:** Never commit feature work directly to `dev` or `main`. Create `feat/...` or `fix/...` branches off `dev`, verify, commit, and merge `--no-ff` back into `dev`.
- **Pushes:** Never push to `origin` without explicit user permission. Use `.\scripts\push-dev.ps1` and push one step at a time.
- **Public `main`:** Keep `main` clean of internal logs (`PROGRESS.md`, `DECISIONS.md`, `USER_FLOWS.md`, `SPEC.md`, `.cursor/`, `scripts/push-dev.ps1`).
- **Verification:** Run `npm run typecheck`, `npm run test`, and `npm run build` before merging every feature branch into `dev`.
- **UI/UX & Stats:** Never fabricate live community numbers as verified facts — label placeholder/preview metrics clearly until official verified figures are provided.

## Build Progress

| Step | Feature / Scope | Branch | Commit | Status | Verification | Push / Promotion |
|------|-----------------|--------|--------|--------|--------------|------------------|
| 1 | Bootstrap repo, `dev` branch, CI/CD & handover logs | `feat/ci-cd-bootstrap` | `7e6163b` | Done | Git & workflow check | Pushed to `origin/dev` |
| 2 | Scaffold Vite + React + TypeScript + Tailwind + Vitest | `feat/vite-scaffold` | `527a4aa` | Done | `typecheck`, `1 file / 1 test`, `build` | Pushed to `origin/dev` |
| 3 | Design system, AWS SBG tokens & motion utilities | `feat/design-system` | `ded08e3` | Done | `typecheck` | Pushed to `origin/dev` |
| 4 | Navbar (mobile drawer) & Hero section | `feat/navbar-hero` | `941bca0` | Done | `typecheck` | Pushed to `origin/dev` |
| 5 | Community Stats & Intro to AWS SBG sections | `feat/stats-intro` | `2f401b1` | Done | `typecheck` | Pushed to `origin/dev` |
| 6 | What We Do (7 Tracks) interactive section | `feat/tracks-section` | `d447a48` | Done | `typecheck` | Pushed to `origin/dev` |
| 7 | Featured Events (Upcoming / Past filter tabs) | `feat/featured-events` | `db1e93a` | Done | `typecheck` | Pushed to `origin/dev` |
| 8 | Learning Hub Preview & Student Project Showcase | `feat/learning-projects` | `105e22b` | Done | `typecheck` | Pushed to `origin/dev` |
| 9 | Community & Chapter Preview, CTA & Footer | `feat/chapter-cta-footer` | `6fde276` | Done | `typecheck` | Pushed to `origin/dev` |
| 10 | Interactive detail/join/register dialogs (native `<dialog>`) | `feat/interactive-dialogs` | `4d62010` | Done | `typecheck` | Pushed to `origin/dev` |
| 11 | Full test suite, build check & log sync | `feat/final-verification` | `679346b` | Done | `typecheck`, `1 file / 6 tests`, `build` | Pushed to `origin/dev` |
| 12 | Ignore TypeScript build info cache | `fix/ignore-tsbuildinfo` | `f2e24a1` | Done | `git status` clean | Pushed to `origin/dev` |
| 13 | GitHub Pages deployment workflow | `feat/github-pages-deploy` | `171ff0d` | Done | `typecheck`, `1 file / 6 tests`, `build` | Pushed to `origin/dev` & promoted to `main` (`8fc65ce`) |
| 14 | Re-theme to AWS Builder Center light palette & sharp corners | `feat/builder-center-theme` | `b81ffc4` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only |
| 15 | Automate CI → promote clean `main` → GitHub Pages deploy | `fix/auto-cicd-pipeline` | `de48e7b` | Done | `typecheck`, `1 file / 6 tests`, `build` | Pushed (`81d2bcd`) & auto-promoted to `main` (`77d6eb4`) |
| 16 | Match exact live `builder.aws.com` dark theme & `0px` corners | `feat/builder-center-exact-theme` | `c724e98` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`33b3683`) |
| 17 | Floating dual-theme switcher (`Tactile Zine` ↔ `Builder Grid`) | `feat/theme-switcher` | `1052e7d` | Done | `typecheck`, `1 file / 7 tests`, `build` | Superseded by Step 18 |
| 18 | Remove theme switcher & lock `Tactile Zine` theme | `feat/lock-zine-theme` | `86b8dd4` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`2e9d9c2`) |
| 19 | Curtain-fall intro animation (`CurtainIntro`) | `feat/curtain-intro` | `c051e65` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`536e44b`) |
| 20 | Lenis smooth scroll, `wipe`/`tilt-snap` reveals, parallax & nav spy | `feat/scroll-animations` | `e23db55` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`f5dabca`) |
| 21 | Multi-directional converging reveals & mouse-tracking backdrop | `feat/multidir-motion-backdrop` | `79b7295` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`1cfd501`) |
| 22 | Tune scroll-reveal ranges to center-stage focal zone | `fix/center-stage-reveals` | `fd395b1` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`5f52049`) |
| 23 | Mobile motion polish (vertical reveals, no clipping, hide cursor spotlight) | `fix/mobile-motion-polish` | `9ef5a35` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`cb5ed4e`) |
| 24 | Static readable main content + scroll-jiggle pixel buddies | `feat/scroll-buddies-static-content` | `8902a26` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`a3b8cfb`) |
| 25 | Card-deck styling for Sections 3, 4 & 5 (Intro, Tracks, Events) | `feat/card-deck-sections` | `bdc0ff3` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`7d90bfb`) |
| 26 | Swipeable fanned card stacks for Learning Hub & Projects | `feat/fan-card-decks` | `8e9873c` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`75f316c`) |
| 27 | Differentiate visual rhythm across Sections 3–7 | `feat/varied-section-rhythms` | `98461e0` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`e9ef5fe`) |
| 28 | Scroll-triggered unfold animation on `FanDeck` side cards | `feat/fandeck-scroll-unfold` | `c99c06c` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`c891f01`) |
| 29 | Distinct inverted light bands for Sections 3, 5 & 7 | `feat/distinct-light-bands` | `fb0c59e` | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only (`19cac78`) |
| 30 | Distinct `FanDeck` centerpieces & mobile side-peek visibility | `feat/distinct-fan-centerpieces-mobile` | _pending_ | Done | `typecheck`, `1 file / 6 tests`, `build` | Local only |

## Step Details

### Step 1 — Bootstrap repo, `dev` branch, CI/CD & handover logs
- Added `.gitignore`, clean `README.md`, `.github/workflows/ci.yml`, `.github/workflows/promote.yml`, and `scripts/push-dev.ps1`.
- Initialized `PROGRESS.md`, `DECISIONS.md`, and `USER_FLOWS.md` on `dev`.

### Step 2 — Scaffold Vite + React + TypeScript + Tailwind + Vitest
- Configured `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/vite-env.d.ts`, `src/test/setup.ts`, `src/main.tsx`, `src/index.css`, `src/App.tsx`, and smoke test `src/App.test.tsx`.
- Verification: `typecheck` passed, `1 file / 1 test` passed, production `build` passed (`1.13s`).

### Step 3 — Design system, AWS SBG tokens & motion utilities
- Built Obsidian + AWS Amber + Cloud Cyan design tokens, architectural grid background, compositor-only scroll reveals (CSS `view()` timeline + `IntersectionObserver` fallback), WCAG 2.2.2 pausable ambient motion, and native `<dialog>` `@starting-style` transitions in `src/index.css`.
- Added structured honest data in `src/data/siteData.ts` (all founding-chapter numbers clearly marked as live-on-launch placeholders).
- Added `src/hooks/useReveal.ts` and `src/components/Reveal.tsx`.

### Step 4 — Navbar (mobile drawer) & Hero section
- Built sticky, scroll-condensing `Navbar` (`src/components/Navbar.tsx`) with geometric SVG mark, 6 section links, `Join Our Community` CTA, and accessible mobile drawer (`Esc` close).
- Built `Hero` (`src/components/Hero.tsx`) with founding chapter badge, headline *"Building Tomorrow's Innovators, Today."*, primary/secondary/tertiary CTAs, interactive orbital + builder console visual, and WCAG 2.2.2 `Pause Motion` / `Play Motion` toggle.

### Step 5 — Community Stats & Intro to AWS SBG sections
- Built `CommunityStats` (`src/components/CommunityStats.tsx`) with 6 Founding Chapter metrics clearly marked as verified-only post-launch placeholders.
- Built `IntroSection` (`src/components/IntroSection.tsx`) highlighting why AWS SBG started, founding chapter identity, student builder outcomes, and an About / Membership CTA.

### Step 6 — What We Do (7 Tracks) interactive section
- Built `TracksSection` (`src/components/TracksSection.tsx`) with asymmetric bento layout showcasing all 7 tracks (Cloud Computing & AWS, AI & Emerging Tech, Technical Workshops, Hackathons & Technical Challenges, Project Development, Expert Sessions & Industry Interaction, Community Building & Collaboration).

### Step 7 — Featured Events (Upcoming / Past filter tabs)
- Built `EventsSection` (`src/components/EventsSection.tsx`) with accessible ARIA `tablist` (`Upcoming` / `Past` / `All Events`), underline indicator (WCAG 1.4.1 safe), status/date badges, `View Details`, and `Register` CTAs for upcoming events.

### Step 8 — Learning Hub Preview & Student Project Showcase
- Built `LearningHubSection` (`src/components/LearningHubSection.tsx`) covering AWS fundamentals, cloud roadmaps, technical tutorials, AWS service explanations, and certification resources + `Explore Learning Hub` CTA.
- Built `ProjectsSection` (`src/components/ProjectsSection.tsx`) with category filter tabs (`All`, `Cloud`, `AI/ML`, `Web`, `DevOps`), tech tags, `View Project` dialog CTA, and `Explore All Projects` reset CTA.

### Step 9 — Community & Chapter Preview, CTA & Footer
- Built `ChapterSection` (`src/components/ChapterSection.tsx`), `CommunityCta` (`src/components/CommunityCta.tsx`) with all 4 actions (WhatsApp, Instagram, Membership, Volunteer), and `Footer` (`src/components/Footer.tsx`) with quick nav, socials, RMDSTIC & official AWS community links, contact email placeholder, and copyright.

### Step 10 — Interactive detail/join/register dialogs (native `<dialog>`)
- Built `ModalDialog` (`src/components/ModalDialog.tsx`) using native `<dialog>` opened via `showModal()`, `closedby="any"` with pointer fallback, `Esc` dismissal, `overscroll-behavior: contain`, and smooth `@starting-style` transitions.
- Wired all 10 landing page sections + Join/Volunteer/Membership, Event Details, Project Details, Learning Hub Path, and Chapter dialogs in `src/App.tsx`.

### Step 11 — Full test suite, build check & log sync
- Expanded `src/App.test.tsx` to verify hero headline/CTAs, motion pause toggle, all 7 tracks, Upcoming/Past event tabs, DevOps project filter, and native `<dialog>` Join preview form submission.
- Verification: `typecheck` passed, `1 file / 6 tests` passed, production `build` passed (`2.83s`).

### Step 12 — Ignore TypeScript build info cache
- Added `*.tsbuildinfo` to `.gitignore` (`f2e24a1`, merged as `6f9f68b`, synced to `origin/dev`).

### Step 13 — GitHub Pages deployment workflow
- Added `.github/workflows/deploy.yml` triggered on `push` to `main` and `workflow_dispatch` to run `npm ci`, `npm run typecheck`, `npm run test`, `npx vite build --base=/AWSSBG---Omkar-Pawar-dev/`, and deploy via `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.
- Keeps `vite.config.ts` root-relative (`/`) for local dev and alternative hosts (Vercel/Netlify).
- Clean `main` branch created and pushed at `8fc65ce` (from `dev` `1932d75`).

### Step 14 — Re-theme to AWS Builder Center light palette & sharp corners
- Replaced the dark obsidian + glowing amber palette with the light-first AWS Builder Center palette (`#FFFFFF` bg, `#F9F9F9` surface, `#080808` ink, `#E1E1E1` hairline borders, `#0073BB` AWS Blue, `#44B9D6` cyan/teal, `#B052FF` purple accents) across `index.html`, `src/index.css`, `src/data/siteData.ts`, `src/App.tsx`, and all section components.
- Removed `blur-3xl` radial neon glows, glassmorphism cards, and `rounded-xl`/`rounded-2xl`/`rounded-3xl`/pill buttons — standardized to crisp `rounded` (`4px`), `rounded-md` (`6px`), and `rounded-lg` (`8px`) corners.
- Preserved a crisp dark `#0F1419` developer console panel in the Hero for contrast on the light canvas.

### Step 15 — Automate CI → promote clean `main` → GitHub Pages deploy
- Updated `.github/workflows/ci.yml` so pushing `dev` runs strict `verify` (`npm ci`, `typecheck`, `test`, `build`) and automatically runs `promote` (`needs: verify`) to publish a clean, redacted snapshot of `dev` → `main` (excluding `PROGRESS.md`, `DECISIONS.md`, `USER_FLOWS.md`, `SPEC.md`, `.cursor`, `scripts/push-dev.ps1`).
- Updated `.github/workflows/deploy.yml` to trigger automatically via `workflow_run` when `CI` succeeds on `dev` (since `GITHUB_TOKEN` pushes don't fire `on: push` workflows), as well as on `push` to `main` and `workflow_dispatch`. Always checks out `ref: main`, re-verifies, builds with `--base=/AWSSBG---Omkar-Pawar-dev/`, and deploys to GitHub Pages.
- Confirmed live end-to-end promotion: `origin/dev` `81d2bcd` auto-promoted clean `origin/main` `77d6eb4`.

### Step 16 — Match exact live `builder.aws.com` dark theme & `0px` corners
- Inspected live `https://builder.aws.com/` in Chrome via `browser` subagent (`get_css_styles` + screenshots) and replaced the earlier light theme guess with the real live Builder Center tokens:
  - Pure `#080808` dark canvas, `#3B3B3B` hairline grid dividers, `#242424` secondary badges, `#F9F9F9` / `#F5F5F5` text.
  - Strict **`0px` border radius** everywhere (zero `rounded-*` classes across all components).
  - Inverted `#FFFFFF` primary CTAs with `#080808` ink (hover `#FF6200`), vivid `#FF6200` hero/upcoming badges, `#B052FF` purple syntax keyword accents, pixel-block brand mark.
  - Calm regular-weight `h1` (`font-weight: 400`) + monospace `h2`/`h3`/badges (`JetBrains Mono`), `#topic-hashtags` in Learning Hub, flat zero-shadow, zero-blur UI.

### Step 17 — Floating dual-theme switcher (`Tactile Zine` ↔ `Builder Grid`)
- Added `src/components/ThemeSwitcher.tsx` (floating bottom-right button toggling `data-theme="zine"` ↔ `data-theme="builder"`), persisted in `localStorage` (`sbg-theme`) and shareable via `?theme=zine` or `?theme=builder`.
- Added `src/components/BuilderTicker.tsx` (pausable `#FF6200` marquee ticker shown only in `Tactile Zine` mode) and a `2px` multi-color scroll-progress bar in `Navbar.tsx` (`zine-only`).
- Styled `Tactile Zine` overrides in `src/index.css` preserving strict `0px` corners: bold `Space Grotesk` display headings, dot-matrix alternating bands (`bg-zine-dots`), hard-offset pressable shadows on buttons/console/tiles/dialogs, and a high-contrast `#FF6200` Join The Guild banner.
- Added unit test in `src/App.test.tsx` covering live theme toggling.

### Step 18 — Remove theme switcher & lock `Tactile Zine` theme
- Deleted `src/components/ThemeSwitcher.tsx` and removed `data-theme` / `localStorage` / `?theme=` toggling from `src/App.tsx` and `index.html`.
- Promoted `Tactile Zine` styles (`Space Grotesk` headings, dot-matrix alternating bands, hard-offset pressable shadows, `#FF6200` Join banner, marquee ticker, `2px` scroll-progress bar, strict `0px` corners) to the permanent default in `src/index.css`, `src/components/BuilderTicker.tsx`, and `src/components/Navbar.tsx`.
- Removed the theme-switcher test from `src/App.test.tsx` (back to 6 focused tests).

### Step 19 — Curtain-fall intro animation (`CurtainIntro`)
- Added `src/components/CurtainIntro.tsx`: a brief (~1.48s total) 4-panel staggered vertical curtain fall with the `AWS SBG @ RMDSTIC` pixel-block lockup and `2px` loading bar in `Tactile Zine` style (`#FF6200`, `#B052FF`, `#44B9D6`, `#34D399` bottom edges, strict `0px` corners).
- Compositor-only `transform`/`opacity` animations in `src/index.css`; tap-to-skip, `aria-hidden="true"`, respects `prefers-reduced-motion: reduce`, and unmounts cleanly once finished.

### Step 20 — Lenis smooth scroll, `wipe`/`tilt-snap` reveals, parallax & nav spy
- Installed `lenis` and added `src/hooks/useLenis.ts` for silky wheel/anchor smooth scrolling (disabled under `prefers-reduced-motion: reduce` and skipped in `jsdom`).
- Upgraded `src/hooks/useReveal.ts`, `src/components/Reveal.tsx`, and `src/index.css` with `up`, `wipe` (`clip-path`), and `tilt-snap` (`translate3d` + `-0.8deg` settle) presets plus `delay` stagger support across both CSS `view()` timelines and `IntersectionObserver` fallback.
- Added CSS `scroll()`-linked parallax depth on the Hero copy and terminal console (`Hero.tsx`).
- Applied staggered `tilt-snap` tile cascades and `wipe` section headings across `CommunityStats`, `IntroSection`, `TracksSection`, `EventsSection`, `LearningHubSection`, `ProjectsSection`, `ChapterSection`, and `CommunityCta`.
- Added active-section scroll-spy (`IntersectionObserver` + sharp `#FF6200` underline) in `Navbar.tsx`.

### Step 21 — Multi-directional converging reveals & mouse-tracking backdrop
- Added `src/components/InteractiveBackdrop.tsx`: fixed pointer-events-none layer behind content featuring a mouse-tracking `#FF6200` spotlight grid, subtle chromatic radial glow, and 10 continuously drifting sharp `0px` geometric shards with opposite mouse-parallax depth (lerped `requestAnimationFrame`, respects `prefers-reduced-motion: reduce`, skips touch/jsdom).
- Expanded `RevealVariant` with `from-left`, `from-right`, `from-top`, and `pop-in` in `src/hooks/useReveal.ts` and `src/index.css` (both `view()` timeline and `IntersectionObserver` fallback).
- Choreographed alternating multi-directional arrivals across `CommunityStats`, `IntroSection`, `TracksSection`, `EventsSection`, `LearningHubSection`, `ProjectsSection`, `ChapterSection`, and `CommunityCta`, and opened semi-transparent section layers so the live backdrop shines through cleanly.

### Step 22 — Tune scroll-reveal ranges to center-stage focal zone
- Updated CSS `view()` `animation-range` in `src/index.css` from `entry 2% entry 36%` to `entry 18–22% cover 38–46%` so animations visibly play and settle as elements rise into the middle of the viewport instead of finishing in the bottom 10%.
- Updated `IntersectionObserver` fallback in `src/hooks/useReveal.ts` to `{ rootMargin: '0px 0px -22% 0px', threshold: 0.18 }` for consistent focal-zone triggering.

### Step 23 — Mobile motion polish (vertical reveals, no clipping, hide cursor spotlight)
- On mobile (`< 768px`), replaced wide horizontal/tilted `from-left`/`from-right` slides and hero parallax with crisp vertical settles (`translate3d(0, 14px, 0)`), fast `entry 4% entry 28%` CSS range, and softer `IntersectionObserver` margins (`-6%`, threshold `0.06`) while keeping full center-stage multi-directional motion on desktop (`>= 768px`).
- Added `overflow-x-clip` on `<main>` (`src/App.tsx`) to prevent horizontal wobble/overflow during scroll on small screens.
- Hid the frozen mouse-tracking spotlight grid and glow on touch/mobile (`@media (hover: none), (max-width: 767px)`) and softened ambient shard opacity.

### Step 24 — Static readable main content + scroll-jiggle pixel buddies
- Updated `src/components/Reveal.tsx` so main content (headings, stats, tracks, events, learning hub, projects, chapter, CTA) renders immediately at full opacity with zero scroll delay or shifting — fast and effortless to read on every device.
- Added `src/components/ScrollBuddies.tsx`: two original sharp `0px` pixel-art builder mascots (**Pixel Cloud Bot** on right margin with `SHIP IT!` badge, **Pixel Terminal Buddy** on left margin with `BUILD_OK` badge) that peek in as you scroll down, **jiggle left/right** reacting to scroll direction (up vs. down), hop playfully when clicked, stay hidden on small mobile screens, and respect `prefers-reduced-motion: reduce`.

### Step 25 — Card-deck styling for Sections 3, 4 & 5 (Intro, Tracks, Events)
- Added `.sbg-deck-frame`, `.sbg-deck-card`, `.sbg-deck-card-active`, desktop-only subtle tilt utilities, and `.sbg-ticket-divider` in `src/index.css` (strict `0px` corners, hard-offset layered deck shadows, flat clean mobile stack).
- Upgraded `IntroSection` (`Deck 01`, 3 fanned pillar cards), `TracksSection` (`Deck 02`, 7 collectible track cards with per-track accent shadows & click-to-spotlight), and `EventsSection` (`Deck 03`, ticket/pass cards with dashed stub dividers while keeping the `Upcoming`/`Past`/`All Events` ARIA `tablist`).
- All cards remain immediately rendered and readable at full opacity with zero scroll-blocking animations.

### Step 26 — Swipeable fanned card stacks for Learning Hub & Projects
- Created reusable `src/components/FanDeck.tsx` stacking cards with circular side-peek offsets (`±14% ± 28px`, subtle rotation `±4.5deg`/`±9deg`, stepped scale & z-index) so left/right cards visibly fan out behind the active front card.
- Supports touch/pointer left-right swipes with live drag feedback (`touch-action: pan-y`), clicking peeking side cards, keyboard `ArrowLeft`/`ArrowRight`, Prev/Next buttons, and index jump bars.
- Converted `LearningHubSection` (`04 / Learning Hub Preview`, `Fan Stack 01`) and `ProjectsSection` (`05 / Student Project Showcase`, `Fan Stack 02`, keeping category `tablist` filtering intact) into `FanDeck` stacks inside `.sbg-deck-frame` containers.

### Step 27 — Differentiate visual rhythm across Sections 3–7
- Eliminated repetitive outer `.sbg-deck-frame` boxes so no two consecutive sections share the same silhouette or surface:
  - **About (`IntroSection`):** Open 2-column editorial spread (sticky manifesto left + 3 staggered horizontal index slips with bold numbered left spines).
  - **Tracks (`TracksSection`):** Dot-matrix asymmetric bento featuring a **solid `#FF6200` poster card** for Track 01 + crisp left-stripe (`border-l-4`) cards for Tracks 02–07.
  - **Events (`EventsSection`):** Full-width `#0D0D0D` band with **horizontal boarding-pass ticket rows** (left date/status stub | vertical dashed perforation | details | right CTA column).
  - **Learning Hub (`LearningHubSection`):** Open centered header + dark swipeable `FanDeck` directly over the live backdrop.
  - **Projects (`ProjectsSection`):** **Inverted `#F2F1EC` paper-zine blueprint grid** with dark `#080808` pop-out cards inside a high-contrast `FanDeck` (`tone="light"`).

### Step 28 — Scroll-triggered unfold animation on `FanDeck` side cards
- Updated `src/components/FanDeck.tsx` so side cards start neatly tucked right behind the single visible front card (`opacity: 0`, `scale(0.96)`, centered) while the front card stays 100% readable immediately.
- Once the deck enters view (`IntersectionObserver`, `threshold: 0.28`, `rootMargin: '0px 0px -10% 0px'`), a brief `220ms` beat triggers the staggered spring fan-out (`cubic-bezier(0.34, 1.48, 0.64, 1)`, `540ms`) popping the peeking cards out to the left and right.
- Skips tucked delay cleanly under `prefers-reduced-motion: reduce` and in environments without `IntersectionObserver`.

### Step 29 — Distinct inverted light bands for Sections 3, 5 & 7
- Created distinct light paper surfaces in `src/index.css` so the page strictly alternates **Dark ↔ Light** with zero identical backgrounds:
  - **Section 3 (`IntroSection`):** Warm cream dot-matrix (`.bg-paper-cream`, `#F7F3E8`) with dark `#080808` index slips.
  - **Section 5 (`EventsSection`):** Cool drafting-mint diagonal stripes (`.bg-paper-mint`, `#EAF2EF`) with dark `#080808` boarding-pass tickets and crisp `5px 5px 0 0 #080808` shadows.
  - **Section 7 (`ProjectsSection`):** Neutral blueprint grid (`.bg-paper-zine`, `#F2F1EC`) with dark `#080808` fanned project cards.

### Step 30 — Distinct `FanDeck` centerpieces & mobile side-peek visibility
- Gave `FanDeck.tsx` a `cardWidthClass` prop and responsive mobile widths (`w-[78%] sm:w-[86%] md:w-full`) plus mobile-tuned fan offsets (`16% + 12px`, `3.5deg`) so adjacent peeking cards are clearly visible on small phone screens instead of hiding behind the center card.
- **Section 6 (`LearningHubSection`):** Tall portrait **pocket field-guide card** (`max-w-[26rem]`) with oversized chapter watermark (`01`–`05`), `border-t-4` accent header, `#topic` hashtags, and bottom progress segments.
- **Section 7 (`ProjectsSection`):** Wide landscape **repo/terminal window card** (`max-w-[40rem]`) with `~/projects/...` titlebar, `main` branch badge, preview strip, and inverted white `View Project` CTA.

## Future Evolution Agenda
- `[ACTIVE]` Replace preview/founding-chapter placeholder stats, events, projects, and leadership roster with official verified AWS SBG @ RMDSTIC data once confirmed.
- `[ACTIVE]` Connect Join / Register / Volunteer dialog submissions to a real backend or Google Form endpoint when ready.
- `[ACTIVE]` Optional: clone/install bookmarked UI/UX skill repos from `ui-ux-resources` if deeper design tooling is desired (`Owl-Listener/designer-skills`, `varunk130/ai-ux-skill-library`, `nextlevelbuilder/ui-ux-pro-max-skill`).
- `[ACTIVE]` Enable GitHub Pages (Source: GitHub Actions) in repo settings and promote `dev` → `main` via `.github/workflows/promote.yml`.
