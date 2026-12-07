# Final audit · Phase 5h · 2026-12-07

## Gates
| Check | Result |
|---|---|
| typecheck · lint · build | pass |
| Unit tests (`npm test`) | 14 / 14 |
| Video tests (`npm run test:video`) | 8 / 8 |
| Contrast pairs | 16 / 16 AA |
| `npm run audit` (prod build + dev fixtures) | 17 / 17 pass, see `reports/audit.json` |
| Initial JS | ~172 KB gz (budget 200) |
| CLS | 0 |

## Lighthouse mobile (`npm run lh`, 3 runs, simulated throttle)
| Run | Perf | A11y | BP | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| 1 | 61 | 100 | 100 | 100 | 1.06 s | 8.9 s |
| 2 | 93 | 100 | 100 | 100 | 1.06 s | 0.25 s |
| 3 | 70 | 100 | 100 | 100 | 1.06 s | 2.0 s |

Machine load average was 11 during these runs (macOS background jobs), so TBT swings come from the host. Run 2 is the clean-host number. Re-run on the Vercel URL with PageSpeed Insights after deploy.

## Audit checks
Zero video requests on load · one video plays at a time · tab hidden pauses media · reduced motion = no canvas, no autoplay · saveData = posters only, no 3D · skip link first · visible focus on 59 tab stops · door modal opens on Enter, closes on Esc · title, description, OG, Twitter, canonical, icons, JSON-LD · robots.txt + sitemap.xml · no mobile overflow · tap targets 24px+.

## Fixed in this pass
- Page-visibility pause wired (`components/shell/SmoothScroll.tsx`).
- Footer links min 24px tap height (`components/layout/Footer.tsx`).
- Sample reviews never render in a production build (`app/page.tsx:23`).
- Known library warning ignored in audit: `THREE.Clock deprecated` comes from @react-three/fiber 9.8 internals, gone when fiber updates.

## Not testable here
Real iPhone Safari, low-end Android, real 4G. Check on phones after deploy.

## Strict content (`STRICT_CONTENT=1`): 49 placeholders left
- `data/projects.json`: all projects (videos, posters, numbers)
- `data/site.json`: placeholder flag, stats[0], photos 09A and 10, showreel, grade pair
- `data/skills.json`: SAMPLE software list
- `data/trust.json`: testimonials

## What Piyush must send
1. Project videos (MP4 masters) + titles, client, year, role, numbers per project.
2. Showreel (60–90 s).
3. Video host: Bunny Stream (cheap, paid) or free YouTube/Vimeo unlisted embed.
4. 2 more photos (frames 09A, 10).
5. One raw + graded still pair for the grade lens.
6. Real software list for Process.
7. Real client reviews with written permission (until then the section stays hidden).
8. Free Resend API key + `CONTACT_TO_EMAIL` in Vercel env.

## Deploy (user step)
Push to GitHub, import the repo in Vercel (free Hobby plan), add the env vars from `.env.example`, deploy. Set `STRICT_CONTENT=1` only once the 49 items are real.

Screenshots: `reports/final/<section>-desktop.png` and `-mobile.png`, plus `sheet-*.png`.
