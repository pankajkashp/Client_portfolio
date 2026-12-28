# PERFORMANCE.md — Piyush Upadhyay Portfolio

Site is video-heavy and 3D. Speed is a feature. These budgets are rules, not wishes. A phase is not done if a budget is broken.

## 1. Targets

| Metric | Target |
|---|---|
| LCP (mobile, Slow 4G) | under 2.5 s |
| CLS | under 0.05 |
| INP | under 200 ms |
| Lighthouse mobile performance | 80 or more |
| Lighthouse accessibility, best practices, SEO | 95 or more |
| First load transfer, excluding 3D assets and videos | 3 MB or less |
| Initial JS (gzip) | 200 KB or less, three/R3F chunk excluded (lazy) |
| Fonts total | 120 KB or less (subset, 3 families, few weights) |

## 2. Loading order (first 5 seconds)

1. HTML with hero headline and poster (LCP element is the hero poster image or headline, not the canvas).
2. Critical CSS, fonts (preload Big Shoulders 800 and JetBrains Mono 400 only).
3. Preloader runs on top of already loading hero poster.
4. After first paint and idle (`requestIdleCallback`, fallback timeout 1.5s): dynamic import of three, R3F, drei.
5. After canvas mounts: load reel GLB, then clapperboard GLB.
6. Doors canvas, GLBs for later sections, hls.js: nothing loads until the section is within 1.5 viewports.
7. Full videos: only on click.

## 3. Video rules (most important)

- `preload="none"` on every `<video>`, `poster` always set, `muted`, `playsinline`, `loop` for previews. No audio track in previews.
- Posters first. Preview files are not requested until a card is both visible (IntersectionObserver, threshold 0.5) and intended (desktop: hover or focus for 120 ms; mobile: card nearest viewport center).
- **One video at a time, site-wide.** All playback goes through `lib/video-controller.ts`: `request(id)` pauses and unloads the previous one (`removeAttribute('src')`, `load()`).
- Max 1 active preview in Work grid. Max 1 in Timeline monitor. Doors: only the active door.
- Previews: 3 to 6 s, 720p max, MP4 H.264 + WebM VP9, 1.5 MB hard limit, aim 600 KB.
- Posters: WebP, `srcset` 640w and 1280w, `sizes` correct, `width` and `height` set, `loading="lazy"` except hero.
- Full video: Bunny Stream HLS only. `hls.js/light` is a dynamic import (111 KB gz), loaded when the player opens. Safari uses native HLS. Low bitrate start, adaptive.
- Never put large MP4 in the repo or `public/`. Build fails if any file in `public/` is over 1.6 MB (script check).
- `navigator.connection.saveData` true or `effectiveType` 2g: posters only, no previews. Chrome and Brave often report 3g on fast links, so 3g still plays muted loops and previews (all under 1 MB). `isLowData` (3g) still turns Lenis off.
- WebGL off only for saveData or 2g. Hero props are built in code (0 KB of models), so on 3g the only cost is the lazy three chunk after idle. Chrome often reports 3g on fast links, which would hide 3D from most real visitors.
- Pause everything on `visibilitychange` hidden.
- Work grid: first 9 cards render, rest on "Load more". Do not mount 25 video elements. A card mounts `<video>` only when it becomes active, otherwise only `<img>`.
- Prefetch: when a card is hovered 400 ms, `<link rel="prefetch">` the HLS manifest only, not segments.

## 4. 3D rules

- Canvas via `dynamic(() => import(...), { ssr: false })`.
- `frameloop="demand"`. Call `invalidate()` only on pointer move (rAF throttled), scroll, and active animations.
- `dpr={[1, 1.5]}` desktop, `dpr={1}` mobile.
- Only one canvas mounted per viewport. Unmount when section is more than 1.5 viewports away. Dispose geometries, materials, textures on unmount.
- `powerPreference: "high-performance"` off on mobile. `antialias` true desktop only.
- No postprocessing library. Grain, vignette, light leak are CSS overlays.
- Shadows: baked or single soft contact shadow plane. No real-time shadow maps on mobile.
- Max lights: 1 key + 1 rim + ambient. Mobile: 1 key + ambient.
- Draw calls under 60 desktop, under 30 mobile (check with `gl.info`).
- Texture limit 1024px. KTX2 where possible.
- VideoTexture only for the active door and monitor. Disposed on switch.
- Mobile: no WebGL for Doors (CSS 2.5D). Hero: 1 prop, no auto-rotate when out of view.
- Fallbacks: no WebGL, reduced motion, saveData, or low-memory (`navigator.deviceMemory` 2 or less): static poster composition, 3D off.
- Pause render when tab hidden or canvas out of view.

## 5. JS and CSS

- Server components by default. Client components only for interaction.
- Dynamic import: three stack, hls.js, GSAP ScrollTrigger plugin registration after hydration.
- Lenis init after first paint. Destroy on reduced motion.
- Tailwind with content purge. No UI kit. No icon packs: inline SVG sprite for under 12 icons.
- No layout shift: every media has fixed aspect-ratio box.
- Preloader is SVG + CSS, under 20 KB, removed from DOM after finish.

## 6. Fonts and images

- `next/font/google`, `subsets: ['latin']`, `display: 'swap'`, `adjustFontFallback` on.
- Big Shoulders Display 700 and 800 only. Instrument Serif regular and italic. JetBrains Mono 400 and 500.
- `next/image` for all stills, AVIF/WebP, `priority` only on hero poster and portrait.
- Grain tile PNG 20 KB, `will-change` not used.

## 7. Caching and hosting (Vercel)

- Static assets in `public/` get immutable cache headers (`Cache-Control: public, max-age=31536000, immutable`) via `next.config` headers for `/models`, `/textures`, `/posters`, `/photos`, `/_next/static`.
- Videos and previews from Bunny CDN, referrer lock set.
- Brotli on. HTTP/2 or 3 default.
- `preconnect` to Bunny CDN host only (not to fonts, next/font self-hosts).

## 8. Measurement

- `npm run lh`: Lighthouse mobile on production build (`next build && next start`), 3 runs, median, saved in `reports/`.
- `npm run shoot`: Playwright screenshots desktop 1440x900 and mobile 390x844 per section.
- Playwright check: count network requests for `.mp4`, `.webm`, `.m3u8` on first load: expect 0. After hovering one card: expect exactly 1 preview request.
- Check `performance.getEntriesByType('largest-contentful-paint')` and report.
- Chrome throttling: 4x CPU slowdown + Slow 4G for mobile run.
- Report numbers in every phase report from Phase 5a onward.

## 9. Budget table per phase (cumulative, first load transfer)

| After phase | Max first load (no 3D assets, no videos) |
|---|---|
| 5a Shell + preloader | 600 KB |
| 5b Hero | 1.2 MB |
| 5c Doors | 1.6 MB |
| 5d Work | 2.2 MB |
| 5e Timeline | 2.5 MB |
| 5f About, Process, Contact | 2.8 MB |
| 5g/5h Polish and final | 3.0 MB |

If a phase breaks its row: fix first, report the number, then stop.

## 10. Final audit checklist

- [ ] Lighthouse mobile 80+ (3-run median) on production URL
- [ ] No console errors or warnings
- [ ] Zero video requests on first load
- [ ] Only one video playing at any time (test by hovering fast across cards)
- [ ] Tab hidden pauses media
- [ ] Reduced motion mode works
- [ ] saveData mode works (DevTools override)
- [ ] Keyboard-only walkthrough passes
- [ ] Contrast checked by script
- [ ] iPhone Safari and low-end Android checked
- [ ] OG image, meta, sitemap, robots, JSON-LD present
- [ ] No placeholder content in production

## Thumbnails (2026-12-29)

- `npm run thumbs` makes 96, 160, 240, 320, 480 and 960 px WebP files from every `public/posters/*-1280.webp`. Run it after adding a poster.
- `lib/image-loader.ts` picks the file by width. The width list must match `next.config.ts`.
- All category panels stay mounted. Their posters load in the background (`components/work/use-warm.ts`), so tabs switch with no request.
- Posters are cached for 30 days (`public/_headers`). To replace a poster, use a new file name.
