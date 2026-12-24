# CLAUDE.md — Piyush Upadhyay Portfolio

Read this file fully at the start of every session. Then read the doc that matches the task:
- UI, styling, motion, copy: `docs/DESIGN.md`
- 3D props, photos, videos, content data: `docs/ASSETS.md`
- speed, budgets, loading order: `docs/PERFORMANCE.md`
- current phase and prompts: `docs/PROMPTS.md`
- project brief: `docs/BRIEF.md`

## Project

- Client: Piyush Upadhyay, video editor and AI video editor.
- Audience: foreign clients (agencies, brands, creators). Site copy is English.
- Tagline: "Turning potential into brands." (client request, 2026-12-24)
- Sub-line: "Video editor & AI video, working worldwide."
- Site type: cinematic, 3D-flavoured, video-heavy portfolio. Work must be shown first and shown well.
- Goal: look like a $10K site. Follow the 8 points of "The $10K Checklist" (mapped in DESIGN.md).

## Concept

A vintage film-studio world, dark. 3D is a mix, not the whole site:
- Hero: one wide film-still photo of Piyush at work, no canvas.
- Selected Work: 3 picture tabs (Micro Drama, UGC Ads, Long Form), 4-column grid, no video names under cards. Feature Video is hidden site-wide in `lib/content.ts` (client request, 2026-12-24). Micro Drama and UGC are vertical only. Long Form holds launch films and the wide micro drama film (client request, 2026-12-25). Doors, About and Process were removed (client request, 2026-12-22).
- Every other section: same cinematic language with light depth (CSS 3D tilt, parallax, film-frame borders). No heavy canvas.
- Navbar carries a ruler that fills with scroll and shows the percent. Timeline section removed (client request, 2026-12-24).
- Work grid is the main proof. Many videos. See PERFORMANCE.md video rules.

## Sections (order)

0. Preloader
1. Hero (full-width studio photo of Piyush, client supplied, headline on the dark left side, clickable film strip, no video, no 3D (client request, 2026-12-23))
2. Letter portal (POTENTIAL; video on tablet and desktop, still frame on phones)
3. Numbers (100+ projects, 3+ years, 4+ countries: one big panel over a moving sheet of real posters, two small panels, no video (client request, 2026-12-25))
4. Worked with (client name plates, trust strip)
5. Tools tunnel ("Tools in. Story out.", generic editing tools, no software names), then Selected Work (tabs, grid, case-study modal)
6. What clients say (paper band, only confirmed client words ship)
7. Pick a frame, any frame (spiral gallery)
8. Contact ("Book a project", WhatsApp, email, LinkedIn)

## Categories

Micro Drama, UGC Ads, Long Form. Videos are YouTube Unlisted, linked with `npm run yt -- <playlist link>`.

## Stack

Next.js (App Router) + TypeScript + Tailwind, three + @react-three/fiber + @react-three/drei, GSAP + ScrollTrigger, Lenis, next/font, Vercel. gltf-transform CLI for Draco and KTX2. Video hosting: Bunny Stream (HLS). hls.js is dynamically imported on click only.

## Hard rules

1. One phase at a time. Never start the next phase without the user saying "next".
2. After each phase: 15-line report (format in PROMPTS.md) + Playwright MCP screenshots (desktop 1440x900 and mobile 390x844). Then stop.
3. Style comes only from DESIGN.md. No generic AI look: no purple gradients, no glassmorphism cards, no AOS fade-ups, no stock icons grid.
4. Fonts: Big Shoulders Display, Instrument Serif, JetBrains Mono only. Inter and Roboto are banned.
5. Colors: ink #0C0B0A, paper #E9E2D3, brass #C8963E, REC red #E5372D, steel #8A857C. Tints and opacities of these only. No new hues.
6. Real brand rule: no Premiere, DaVinci, After Effects, Adobe names or logos in UI, icons or copy. Software names appear as plain text in the Process section only. UI is generic editing UI.
7. Never commit large MP4 files. Videos live on Bunny. Repo holds only posters (WebP) and tiny previews if needed.
8. Every GLB: Draco compressed, 1.5 MB or less, licence logged in ASSETS.md. No licence, no use.
9. Only one video plays at a time, site-wide. Only one WebGL canvas mounted at a time per viewport.
10. `prefers-reduced-motion`: static poster, simple fade, 3D off. `saveData` or slow connection: posters only.
11. WCAG AA contrast, keyboard navigation, semantic HTML, real meta tags, alt text. REC red is borderline on ink (about 4.5:1): dots, icons and large text only.
12. Mobile is designed separately, not shrunk. See DESIGN.md mobile rules.
13. Code has no comments. Clean, typed, small files, named exports.
14. Use Context7 MCP for latest R3F, drei, Next.js, GSAP docs before writing code that depends on them.
15. Use UI UX Pro Max and frontend-design skills only for spacing and accessibility checks, never for visual style.
16. No placeholders that look like real client logos or fake testimonials. Placeholders are clearly marked in data files.

## Reply style

Short Hinglish. Complete information, no long explanations. When fixing, give file and line number with the exact change, not a full rewrite. Do not ask the user to run terminal commands: run them yourself, or add an npm script.

## Folder layout

```
app/
  layout.tsx
  page.tsx
  api/contact/route.ts
  credits/page.tsx
  canvas/page.tsx
components/
  preloader/
  hero/
  doors/
  work/
  timeline/
  about/
  process/
  contact/
  ui/
  three/
lib/
  gsap.ts
  lenis.ts
  video-controller.ts
  projects.ts
  timecode.ts
data/
  projects.json
  site.json
public/
  posters/
  previews/
  models/
  textures/
  photos/
  fonts/
scripts/
  make-assets.mjs
  optimize-models.mjs
docs/
  CLAUDE.md DESIGN.md ASSETS.md PERFORMANCE.md PROMPTS.md
```

## npm scripts (must exist)

`dev`, `build`, `start`, `lint`, `typecheck`, `shoot` (Playwright screenshots desktop and mobile into `reports/`), `lh` (Lighthouse mobile run), `assets` (video/poster/preview pipeline), `models` (GLB optimize).

## Definition of done (per phase)

- `typecheck`, `lint`, `build` pass.
- Phase deliverables exist and run.
- Screenshots taken desktop and mobile.
- 15-line report posted.
- Budgets in PERFORMANCE.md not broken.
