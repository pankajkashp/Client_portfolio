# PROMPTS.md — Piyush Upadhyay Portfolio

Paste these into Claude Code one at a time. Order: Setup, Master prompt, Phase 1 to 5. Each phase ends with a report and screenshots, then stops.

## Setup (once)

1. Create folder `piyush-portfolio`, put the 5 files inside `docs/` and a copy of `CLAUDE.md` in the project root.
2. In Claude Code, add MCPs:
   - Playwright MCP (screenshots)
   - Context7 MCP (latest R3F, drei, Next.js, GSAP docs)
3. Optional skills: UI UX Pro Max, frontend-design (spacing and accessibility only).
4. Have ready: Node 20+, ffmpeg, a Vercel account, a Bunny Stream library.

## 15-line report format (after every phase)

```
PHASE: <name>
STATUS: done | blocked
1-5.  What was built (one line each, file paths)
6-8.  Decisions taken (and why, one line each)
9-10. Budget numbers: first-load KB, JS KB gz, LCP, Lighthouse mobile
11.   Accessibility: contrast, keyboard, reduced motion result
12.   Mobile: what was designed differently
13.   Known issues (max 2)
14.   Screenshots: reports/<phase>-desktop.png, reports/<phase>-mobile.png
15.   Needs from user (assets, content, decisions) or "none"
```
After the report: stop. Wait for "next".

---

## Master prompt (first message in Claude Code)

```
Read CLAUDE.md, then DESIGN.md, ASSETS.md, PERFORMANCE.md fully. This is the Piyush Upadhyay video editor portfolio: a vintage film-studio, dark, 3D-flavoured, video-heavy site for foreign clients.

Rules:
- One phase at a time. After each phase: 15-line report (format in PROMPTS.md) and Playwright screenshots desktop 1440x900 and mobile 390x844. Then stop and wait for "next".
- Style only from DESIGN.md. Follow the 8 points of The $10K Checklist. No generic AI look.
- No Premiere, DaVinci, After Effects, Adobe logos or UI copy. Generic editing UI.
- Use Context7 for R3F, drei, Next.js, GSAP docs before using their APIs.
- No code comments. Replies in short Hinglish with complete info. Do not ask me to run commands, run them yourself.
- Never put big MP4 in the repo. Budgets in PERFORMANCE.md are hard limits.

Confirm you read all four files by listing, in 8 lines, the key constraints you will follow. Then wait for "start phase 1".
```

---

## Phase 1: Concept and brief lock

```
PHASE 1: Concept and brief.
Create docs/BRIEF.md (one page): goal, audience (foreign clients), tagline, sections in order, the 3D mix (hero canvas, doors canvas, everything else light depth), success metrics from PERFORMANCE.md, and a list of 8 risks with fixes (LCP vs 3D, one-scroll-owner, many videos, mobile, licences, content delays, contrast on REC red, preloader length).
Also create data/site.json and data/projects.json with typed schema from ASSETS.md and 10 clearly flagged placeholder projects (2 per category, placeholder: true).
Do not write UI yet. Finish with the 15-line report. No screenshot needed for this phase except a screenshot of a rendered docs/BRIEF.md preview if easy; otherwise write "n/a".
```

## Phase 2: Design system

```
PHASE 2: Design system from DESIGN.md.
1. Scaffold Next.js App Router + TypeScript + Tailwind. Install gsap, lenis, three, @react-three/fiber, @react-three/drei (do not use them yet).
2. Set up next/font for Big Shoulders Display (700, 800), Instrument Serif (400 and italic), JetBrains Mono (400, 500).
3. Put all colors, type scale, spacing, easings, durations as CSS variables and Tailwind theme tokens exactly as in DESIGN.md.
4. Build the base UI components in components/ui: Button (primary, ghost), Tag, Label, Container, Section, FilmFrame (corner brackets), Timecode, RecDot, Marquee, FormField, Slate (static).
5. Create /styleguide route showing every token and component in all states, desktop and mobile.
6. Write scripts/contrast.mjs that checks all color pairs from DESIGN.md and prints pass/fail for AA. Add npm script `contrast`. Run it and report results. REC red is allowed only for dots, icons, large text.
7. Add npm scripts: typecheck, lint, shoot, lh, assets, models (stubs where needed).
Screenshot /styleguide desktop and mobile. Report. Stop.
```

## Phase 3: Design canvas (static mockups)

```
PHASE 3: Design canvas.
Build /canvas route: static, non-animated, full-fidelity mockups of every section using the design system and placeholder content: preloader (3 key frames side by side: timecode, leader count, slate), hero, showreel + stats, doors (5 doors, one open), selected work (filter + grid with mixed aspect ratios + modal state), timeline (desktop and mobile versions), about contact sheet, process band, contact + form, nav and footer. Each section has a desktop frame (1440) and a mobile frame (390) side by side.
No real 3D yet: use posters, CSS gradients and the Slate component as stand-ins. Annotate each frame with mono labels: section name, what is 3D, what is video, what animates.
This canvas is what I approve before any real build. Screenshot the whole /canvas page in segments (desktop and mobile). Report. Stop.
```

## Phase 4: Assets

```
PHASE 4: Assets from ASSETS.md.
1. Create the licence log table in ASSETS.md and fill it for each asset used. If a 3D prop is not available yet, create a clearly named stub and list what I must generate (with the exact prompts from ASSETS.md).
2. Write scripts/make-assets.mjs and scripts/optimize-models.mjs. `npm run assets` takes assets-src/videos/*.mp4 and outputs posters (640, 1280 WebP), previews (MP4 + WebM) with the ffmpeg settings from ASSETS.md, prints size table, fails on limits. `npm run models` optimizes GLB with Draco and KTX2 (fallback WebP textures if toolkit missing) and fails if over 1.5 MB.
3. Build the door hall geometry as code (door slab, frame with emissive edge, hall walls, light), textures in public/textures, grain tile, wood texture (CC0 source logged).
4. Photo pipeline: crop, grade, export sizes. Use placeholder frames until real photos exist.
5. Add build check that fails if any file in public/ is over 1.6 MB, and fails on placeholder content when STRICT_CONTENT=1.
6. Create lib/video-controller.ts (single-playback controller) with tests.
Screenshot: a simple /assets-test route showing every asset loaded (posters, door hall render in a small canvas, grain overlay, photo frames). Report with sizes. Stop.
```

## Phase 5: Code (sub-phases, one at a time)

### 5a Shell and preloader
```
PHASE 5a: App shell and preloader.
Layout, nav (desktop top bar with live timecode clock; mobile bottom bar), footer, Lenis + GSAP setup (after first paint), grain overlay, vignette, viewfinder cursor (desktop fine pointer only), skip link, focus styles, meta tags and OG, JSON-LD, sitemap, robots.
Preloader exactly as DESIGN.md: timecode, leader sweep and 3-2-1, slate clap, flash, then hero reveal. SVG + CSS + GSAP only, 1.8 to 3.0 s tied to real load, skip button, plays on every load, reduced motion fade. Sound toggle component exists but default OFF and no audio files yet.
Measure first-load KB, LCP. Screenshots at 3 preloader moments + page after. Report. Stop.
```

### 5b Hero
```
PHASE 5b: Hero.
LCP is the hero poster or headline, not the canvas. Headline with line mask reveal. Showreel loop behind (poster first, preview loads on idle on desktop only if saveData false). Canvas via dynamic import after idle: reel and clapperboard GLBs (stubs if not ready), cursor parallax, frameloop demand, dpr [1,1.5]. Mobile: one prop, drag to tilt, no heavy lights. Portrait in viewfinder frame with REC overlay (desktop). Fallbacks for no WebGL, reduced motion, saveData.
Letter Portal (DESIGN.md signature effects) from hero into showreel. Props are built in code (no GLB needed).
Measure LCP, JS gz, draw calls (gl.info). Screenshots desktop, mobile. Report. Stop.
```

### 5c Doors
```
PHASE 5c: Doors.
Desktop: R3F canvas 2, five doors in a shallow arc inside the hall from Phase 4. Cursor proximity brightens frame, door cracks 8deg; hover opens fully with GSAP hinge, light spills, preview plays on the active door only (VideoTexture), others show poster. Click opens category work modal. Keyboard: arrows move focus, Enter opens, accessible list of 5 links for screen readers.
Mobile: CSS 2.5D horizontal snap carousel, tap to open, no WebGL.
Mount canvas only near viewport, dispose on unmount. Confirm only one video plays. Measure draw calls and first-load KB. Screenshots: closed, hover, open (desktop), carousel (mobile). Report. Stop.
```

### 5d Work
```
PHASE 5d: Selected Work.
Filter bar, grid with mixed aspect ratios, first 9 cards + "Load more". Card: poster, film brackets, hover tilt (max 6deg), intent-based preview (120 ms desktop, centered card on mobile) via video-controller. Case-study modal: custom player (no browser chrome), hls.js dynamic import on open, Bunny HLS URL from env, Safari native, scrub, mute, fullscreen, ESC, focus trap, brief/role/tools/result, related projects. URL state for open project (?p=id) so links are shareable.
Film flutter on cards (DESIGN.md signature effects). Playwright check: 0 video requests on load, exactly 1 preview request after hovering one card, never 2 playing at once. Screenshots. Report with numbers. Stop.
```

### 5e Timeline
```
PHASE 5e: Timeline.
Sticky section. Monitor (16:9, safe-area guides, timecode), ruler, tracks V1 V2 A1, clips from projects (widths by duration, thumbnail strips from poster), red 2px playhead with brass cap, transport (prev, play, next) with generic icons, spacebar play/pause, arrow keys step clips. Scroll drives playhead; clip under playhead loads in monitor (poster, then preview; full on click via the same player). Only one video plays. Ensure no scroll hijack conflict with Lenis (pin with ScrollTrigger, single scroll owner).
Mobile: sticky monitor, vertical clip list, tap to load, no horizontal scroll hijack.
Screenshots at 3 playhead positions + mobile. Report. Stop.
```

### 5f About, Process, Contact
```
PHASE 5f: About, Process, Contact.
About: contact-sheet photo grid with frame numbers, bio, slate. Process: inverted paper band, six steps, skills as plain text columns (software names as text, no logos). Contact: "Let's roll.", WhatsApp (wa.me link from E.164), email, "Book a project" form with fields in DESIGN.md. /api/contact route handler: validation (zod), honeypot, simple rate limit, send with Resend (RESEND_API_KEY env), success state "TAKE 1 - SENT". Footer, /credits page for CC-BY items.
Raw to Graded lens (DESIGN.md signature effects). Check keyboard, labels, error states without relying on color alone. Screenshots desktop and mobile. Report. Stop.
```

### 5g Polish
```
PHASE 5g: Polish (only after 5a-5f approved).
Film tunnel into Selected Work (desktop, only within budget), light leak on hero and preloader, timecode flicker, count-up stats, marquee, door sound toggle (OFF default, small optional audio files under 100 KB each), extra prop (camera) only if budget allows, magnetic-less hover refinements, micro-interactions. Nothing here may break budgets. Remove any effect that is noticed before the work. Screenshots. Report. Stop.
```

### 5h Final audit and deploy
```
PHASE 5h: Final audit and deploy.
Run the final audit checklist in PERFORMANCE.md. Fix every miss. Run contrast, typecheck, lint, build with STRICT_CONTENT=1 (expect failure until real content is in, report what is missing). Deploy to Vercel preview. Run Lighthouse mobile 3 times on the preview URL, report median. Test with reduced motion and saveData. Produce reports/FINAL.md with numbers and a list of what I still need to supply (videos, photos, bio, numbers). Screenshots of every section desktop and mobile. Report. Stop.
```

---

## Fix prompts (use anytime)

Line-level fix:
```
Fix only this. File: <path>, line <n>. Change: <exact change>. Do not touch anything else. Reply with file, line and the new code only.
```

Perf regression:
```
Budget broken: <metric> is <value>, limit is <limit>. Find the cause with measurement, fix the smallest thing, re-measure, report before/after in 5 lines.
```

Design drift:
```
This section drifted from DESIGN.md: <section>. Compare against DESIGN.md sections 3 to 11 and list mismatches by file and line. Fix them. No new styles.
```

Content swap (when real content arrives):
```
Real content is ready in assets-src/. Run npm run assets, update data/projects.json and data/site.json, remove placeholder flags, rebuild with STRICT_CONTENT=1, and report sizes and any limit failures.
```

## Deploy notes

- Vercel env: `NEXT_PUBLIC_BUNNY_CDN_HOST`, `NEXT_PUBLIC_BUNNY_LIBRARY_ID`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (optional, needs a verified domain), `NEXT_PUBLIC_SITE_URL`.
- Bunny: set allowed referrers to production domain and localhost.
- Domain: connect after the final audit passes.
