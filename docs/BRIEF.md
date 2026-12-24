# BRIEF.md — Piyush Upadhyay Portfolio

One page. Locked in Phase 1. Changes need the user's OK.

## Goal

Win paid projects from foreign clients. The visitor should see real work in the first 10 seconds, feel a $10K level of craft, and reach "Book a project" or WhatsApp in two clicks from anywhere.

## Audience

Agencies, brands and creators outside India (US, UK, EU, Gulf, AUS). They scan on a laptop at work or on a phone between calls. They judge by: the work, the speed of the site, and how easy it is to contact. English copy, timezone-friendly availability line.

## Voice

- Tagline: **Turning potential into *brands.***
- Sub-line: Video editor & AI video, working worldwide.
- Tone: short, dry, confident. Film vocabulary used lightly. No "passionate", "seamless", "cutting-edge".

## Direction

Vintage film studio, dark. Ink rooms, brass fittings, paper type, one red REC signal. Slate, doors, timeline and viewfinder are the language on every screen. Fonts: Big Shoulders Display, Instrument Serif, JetBrains Mono. Five colors only.

## Sections (in order)

| # | Section | Primary job | Depth |
|---|---|---|---|
| 0 | Preloader | Set the world in 1.8 to 3.0 s, tied to real load, skippable | SVG + CSS + GSAP |
| 1 | Hero | Headline + showreel loop + floating props | **3D canvas 1** |
| 2 | Showreel + stats | One click to the reel, 3 count-up numbers, film strip below | light depth |
| 3 | Worked with | Trust: client name plates (logos only with permission) | flat |
| 4 | Doors + Behind the doors | 5 categories, door opens, preview plays inside; EDL list of services below | **3D canvas 2** (desktop), CSS 2.5D (mobile) |
| 5 | Selected Work | Main proof: filter, mixed-ratio grid, case-study modal | light depth |
| 6 | Timeline | Editor-style: monitor, ruler, V1 V2 A1, playhead | light depth |
| 7 | From the edit bay | 2 to 3 client quotes, hidden until real | flat |
| 8 | About / Behind the cut | Contact-sheet photos, bio, slate | light depth |
| 9 | Process / Skills | Inverted paper band, 6 steps, software as plain text | flat |
| 10 | Contact | Film strip, "Let's roll.", WhatsApp, email, LinkedIn, Book a project form | light depth |

Work is never more than one scroll away: two poster film strips, the doors, the grid, the timeline.

## The 3D mix

- **Canvas 1, Hero:** reel + clapperboard GLBs, cursor parallax, `frameloop="demand"`. Mobile: one prop (reel), drag to tilt.
- **Canvas 2, Doors:** hall and doors built in code (0 KB model), video texture only on the active door. Mobile: no WebGL.
- **Everything else:** CSS 3D tilt (max 6deg), parallax (max 40px), film-frame brackets. No third canvas.
- Only one canvas mounted per viewport. Off for reduced motion, saveData, low memory, no WebGL.

## Success metrics (from PERFORMANCE.md)

| Metric | Target |
|---|---|
| LCP mobile, Slow 4G | < 2.5 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| Lighthouse mobile perf | ≥ 80 |
| Lighthouse a11y, best practices, SEO | ≥ 95 |
| First load (no 3D, no video) | ≤ 3 MB |
| Initial JS gz (three chunk excluded) | ≤ 200 KB |
| Fonts | ≤ 120 KB |
| Video requests on first load | 0 |
| Videos playing at once | ≤ 1 |

Business metrics (after launch): contact form + WhatsApp clicks per 100 visits, reel play rate, average work cards opened per visit.

## Risks and fixes

| # | Risk | Fix |
|---|---|---|
| 1 | **LCP vs 3D:** canvas or preloader pushes LCP past 2.5 s | LCP = hero poster or headline in server HTML. Preloader overlays an already-painting hero. three/R3F imported after idle. GLBs after canvas mount. |
| 2 | **One scroll owner:** Lenis, ScrollTrigger pin (Timeline) and canvas fight over scroll | Lenis is the only scroll source; ScrollTrigger uses Lenis via `scrollerProxy`-free ticker sync. No section uses its own wheel listener. Mobile Timeline has no pin. |
| 3 | **Many videos:** 10 to 25 projects, previews kill bandwidth and CPU | Posters only on load. `video-controller` allows one playing video site-wide. Preview loads on intent (120 ms hover / centered card). Full video = Bunny HLS on click. Playwright test counts requests. |
| 4 | **Mobile collapse:** desktop layout shrunk onto 390px | Mobile designed per section in DESIGN.md §11: bottom nav, door carousel, vertical timeline list, single-column work with centered autoplay. Reviewed in Phase 3 canvas before build. |
| 5 | **Licences:** GLB or texture with unclear rights | No licence row in ASSETS.md = file not allowed. CC0 preferred. CC-BY credited on /credits. Generator terms saved. |
| 6 | **Content delays:** videos, photos, bio arrive late | Build on flagged placeholders (`placeholder: true`, "SAMPLE" tag). `STRICT_CONTENT=1` build fails until real. Content checklist in ASSETS.md §7 sent to client now. |
| 7 | **REC red contrast** (~4.5:1 on ink) | Red only for dots, icons, 18px+ bold and the 2px playhead. Errors use icon + text, not color alone. Contrast script in Phase 2. |
| 8 | **Preloader too long / annoying** | Min 1.8 s, max 3.0 s, tied to real load. Skip button always. Plays on every load (client request). Reduced motion = 200 ms fade. Under 20 KB, removed from DOM after. |

## Out of scope (MVP)

Camera prop (polish only if budget allows), testimonials and client logos (hidden until real + permission), sound on by default, blog, CMS.

## Open decisions for the client

1. Real stats (projects delivered, years, countries).
2. Based-in city, timezone, availability line.
3. WhatsApp number, email, socials.
4. Bunny Stream library (host + library id).
5. Domain name.
