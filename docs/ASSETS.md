# ASSETS.md — Piyush Upadhyay Portfolio

Everything that is not code: 3D props, textures, photos, videos, and the data that drives the site.

## 1. Asset list

| Asset | Used in | Format | Limit |
|---|---|---|---|
| Film reel GLB | Hero, preloader accents | GLB, Draco, KTX2 textures | 1.5 MB |
| Clapperboard GLB | Hero, About accent | GLB, Draco, KTX2 | 1.5 MB |
| Vintage camera GLB | Hero (optional, polish phase) | GLB, Draco, KTX2 | 1.5 MB |
| Door, hall, frame | Doors section | Built from boxes/planes in code | 0 KB model |
| Wood texture | Doors | KTX2 or WebP 1024px | 150 KB |
| Grain tile | Global overlay | PNG 256px tile | 20 KB |
| Piyush photos | Hero, About, Contact | WebP/AVIF | 150 KB each |
| Posters | Work, Timeline, Doors | WebP, 640w and 1280w | 60 KB / 140 KB |
| Previews | Cards, Doors, Timeline | MP4 H.264 + WebM VP9, muted | 1.5 MB each, aim 600 KB |
| Full videos | Player modal | Bunny Stream HLS | not in repo |

Scale/light-meter and monitor props are cut from MVP. Use 2D cutouts or skip.

## 2. 3D props: generate or source

### Option A: generate (preferred, matches one art direction)
Use an AI 3D tool (Meshy, Tripo, or similar). Same style prompt for all props so they feel commissioned.

Style suffix for every prompt:
`vintage 1950s cinema equipment, matte black painted metal, aged brass details, worn leather, subtle scratches, game-ready PBR, low poly under 30k triangles, clean topology, single object, neutral pose`

Prompts:
- Reel: `35mm film reel with film tape partly unspooled, six-hole metal reel, ` + suffix
- Clapperboard: `classic wooden and black clapperboard, hinged clapper stick open 20 degrees, blank slate area, ` + suffix
- Camera: `vintage 16mm cine camera with top-mounted twin magazines and lens turret, ` + suffix

Check generator terms: commercial use must be allowed on your plan. Save the terms screenshot or URL in the licence log.

### Option B: source (CC0 or licensed)
Sketchfab filter: Downloadable, CC0 or CC-BY. Prefer CC0. Also check Poly Pizza and Kenney for CC0.
For each model, fill the log below before using it.

### Licence log (must be filled, no row = not allowed in repo)

| File | Source URL | Author | Licence | Attribution needed | Commercial OK | Size after optimize |
|---|---|---|---|---|---|---|
| reel.glb | Not needed: built in code (components/three/ReelModel.tsx) | Project | Own work | No | Yes | 0 KB |
| clapperboard.glb | Not needed: built in code (components/three/ClapModel.tsx) | Project | Own work | No | Yes | 0 KB |
| camera.glb | PENDING (polish phase, optional) | | | | | |
| textures/walnut-1k.webp | scripts/make-textures.mjs (procedural, generated in repo) | Project | Own work | No | Yes | see report |
| textures/grain-256.png | scripts/make-textures.mjs (procedural, generated in repo) | Project | Own work | No | Yes | see report |
| Door hall geometry | components/three/DoorHall.tsx (code) | Project | Own work | No | Yes | 0 KB |

Stubs until GLBs arrive: `components/three/ReelStub.tsx` and `components/three/ClapStub.tsx` (primitives in code, clearly named, 0 KB). `npm run models` refuses any GLB without a filled row here.

### What the user must generate (Meshy or Tripo, plan that allows commercial use)
1. Reel: `35mm film reel with film tape partly unspooled, six-hole metal reel, vintage 1950s cinema equipment, matte black painted metal, aged brass details, worn leather, subtle scratches, game-ready PBR, low poly under 30k triangles, clean topology, single object, neutral pose`
2. Clapperboard: `classic wooden and black clapperboard, hinged clapper stick open 20 degrees, blank slate area, vintage 1950s cinema equipment, matte black painted metal, aged brass details, worn leather, subtle scratches, game-ready PBR, low poly under 30k triangles, clean topology, single object, neutral pose`
Export GLB, put in `assets-src/models/`, add the row above (source URL, plan, terms link), then `npm run models`.

CC-BY items: add credit lines to `/credits` page and footer link.

### Optimize
Run via `npm run models` (script wraps gltf-transform):
```
npx @gltf-transform/cli optimize in.glb out.glb --compress draco --texture-compress webp
npx @gltf-transform/cli etc1s out.glb out.ktx2.glb
```
KTX2 needs the KTX-Software `toolkit` installed. If unavailable, ship WebP textures at 1024px or less and note it in the report. Target 1.5 MB or less per GLB. Resize textures to 1024px max. Load via drei `useGLTF` with Draco decoder path and `useKTX2` where used. Preload only the hero models after first paint.

## 3. Doors, hall, frame (no external model)

Built in code with boxes and planes:
- Door slab: box, walnut texture, brass handle (cylinder), number plate (plane with mono text texture).
- Frame: 4 boxes, emissive brass line on inner edge for proximity glow.
- Hall: floor plane, back wall, ceiling, two side walls, warm spot light from above.
- Inside door: plane that shows poster texture; swaps to VideoTexture only for the active door.

Textures: walnut wood from ambientCG or Poly Haven (both CC0). 1K, convert to KTX2 or WebP. Log them in the licence table.

## 4. Photos of Piyush

Collect from client (4 to 6):
1. Clean portrait, plain background, good light.
2. Two at-desk editing shots (screens visible but no brand UI readable).
3. One candid on shoot or at location.
4. Optional: one with headphones or hands on keyboard (detail).

Process:
- Originals in `assets-src/photos/` (git-ignored).
- Output via `npm run assets`: crop, grade (warm shadows, lifted blacks, light grain), export WebP 1600w + 800w + 400w, AVIF if available. Max 150 KB each.
- Write alt text in `data/site.json`.
- Get written OK from Piyush to publish (message is enough).

Received (2026-12-07, supplied by Piyush, own photos):

| File | Source | Used in | Note |
|---|---|---|---|
| `piyush-01-{400,800,1600}.webp` | `assets-src/photos/01-portrait.png` | Hero portrait frame, About (08) | Transparent cutout flattened on ink |
| `piyush-02-{400,800,1600}.webp` | `assets-src/photos/02-desk.png` | About lead frame (07A) | Screens show generic editing UI, no readable brand at web size |
| `piyush-studio-{phone,tablet,wide}.webp` | `assets-src/ref/person.png` | Hero | Supplied by client 2026-12-24, graded by `scripts/grade-hero.mjs` |

Placeholder: until photos arrive, use ink-raised box with frame brackets and text "PHOTO 07A". Never use stock people.

## 5. Video pipeline (video-heavy site)

Every project has 3 versions. Source files stay outside the repo in `assets-src/videos/` (git-ignored).

### Version 1: poster (repo, `public/posters/`)
```
ffmpeg -ss 1.5 -i SRC.mp4 -frames:v 1 -vf "scale=1280:-2" -c:v libwebp -quality 78 ID-1280.webp
ffmpeg -ss 1.5 -i SRC.mp4 -frames:v 1 -vf "scale=640:-2" -c:v libwebp -quality 72 ID-640.webp
```
Pick the best frame by hand if 1.5s is dull; allow `--at` option in the script.

### Version 2: preview loop (3 to 6s, muted, no audio track)
```
ffmpeg -ss START -t 5 -i SRC.mp4 -an -vf "scale=720:-2,fps=24" -c:v libx264 -profile:v main -crf 28 -preset veryfast -pix_fmt yuv420p -movflags +faststart ID.mp4
ffmpeg -ss START -t 5 -i SRC.mp4 -an -vf "scale=720:-2,fps=24" -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 ID.webm
```
Vertical (9:16): `scale=-2:960`. Target 600 KB, hard limit 1.5 MB. Re-encode with higher CRF if over. Seamless loop: choose a start where motion is continuous or add 8-frame crossfade.

Hosting for previews: Bunny Storage + Pull Zone (CDN). Not in the repo. Repo keeps only the URL in data. Optional: keep the first 6 previews in `public/previews/` for the hero and first doors view.

### Version 3: full video (Bunny Stream)
- Create a Bunny Stream library. Upload originals (H.264 or ProRes OK, Bunny transcodes to HLS).
- Enable MP4 fallback only if needed.
- Store `bunnyVideoId` and library CDN host in `.env.local`:
  `NEXT_PUBLIC_BUNNY_CDN_HOST=vz-xxxxxxxx-xxx.b-cdn.net`
  `NEXT_PUBLIC_BUNNY_LIBRARY_ID=...`
- HLS URL: `https://{host}/{videoId}/playlist.m3u8`
- Allowed referrers set to the production domain and localhost in Bunny dashboard.
- Loaded only on click. hls.js dynamic import, Safari uses native HLS.

### Script
`npm run assets` reads `assets-src/videos/*.mp4` and `data/projects.json`, produces posters and previews into `out-assets/`, prints a table of sizes, and fails if any preview is over 1.5 MB or poster over 140 KB.

## 6. projects.json schema

```
{
  "id": "string, kebab-case, unique",
  "title": "string",
  "category": "short-form | long-format | launch-video | microdramas | ugc-ads",
  "year": 2025,
  "role": "string",
  "tools": ["string"],
  "client": "string or null",
  "summary": "one sentence",
  "result": "string or null",
  "aspect": "16:9 | 9:16 | 1:1",
  "durationSec": 42,
  "poster": { "w640": "/posters/id-640.webp", "w1280": "/posters/id-1280.webp", "alt": "string" },
  "preview": { "mp4": "url", "webm": "url" },
  "bunnyVideoId": "string",
  "featured": false,
  "order": 1,
  "placeholder": true
}
```
Rules: `placeholder: true` items show a small "SAMPLE" mono tag in dev and are blocked from production build (build fails if any placeholder remains and `NODE_ENV=production` with `STRICT_CONTENT=1`).

`site.json`: name, tagline, subline, email, whatsapp (E.164), socials, stats (flagged placeholder), bio, photo alts, availability text.

## 7. Content checklist to collect from Piyush

- [ ] 5 categories, 2 to 3 real projects each (minimum 10 total, up to 25)
- [ ] For each: final video file, title, year, role, tools, client (if allowed), one-line result
- [ ] Best 3-6 second moment for each preview
- [ ] Showreel (60 to 90 s)
- [ ] 4 to 6 photos + permission (2 of 4 in: portrait, desk)
- [ ] Bio (3 to 4 sentences), based-in city, availability, timezone
- [ ] WhatsApp number, email, socials
- [ ] Testimonials with name and permission (optional; none = section hidden)
- [ ] Client logo permission (optional; none = hidden)
- [ ] Bunny Stream account and library

## 8. Naming

`kebab-case`, no spaces. Posters `{id}-640.webp`, `{id}-1280.webp`. Previews `{id}.mp4`, `{id}.webm`. Photos `piyush-{nn}-{400|800|1600}.webp`. Models `reel.glb`, `clapperboard.glb`, `camera.glb`.
