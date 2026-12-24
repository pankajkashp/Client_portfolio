# DESIGN.md — Piyush Upadhyay Portfolio

Single source of style. If something is not here, ask before inventing.

## 1. Direction

Vintage cinema, dark. A film-studio world: ink-black rooms, brass fittings, paper-white typography, one red REC signal. Warm, tactile, precise. Confident, not loud.

Mood words: projector-lit, tactile, rehearsed, quiet-confident.
Not: neon, cyber, glass, gradient-blob, template.

## 2. The $10K Checklist mapped

| # | Point | How this site does it |
|---|---|---|
| 1 | Point of view | Vintage film-studio, dark. Doors, slate, timeline, viewfinder are the language. Committed everywhere. |
| 2 | Typography that works | Big Shoulders Display (film-marquee titles) + Instrument Serif (body, italic accents) + JetBrains Mono (timecode, labels). Scale carries hierarchy. |
| 3 | Restrained color | 5 colors only. Brass is the single action color. Red only for REC. |
| 4 | Hierarchy that breathes | One primary per screen. Big type, big gaps, clear secondary and tertiary. |
| 5 | Imagery with intent | Client's own photos in one grade. Work posters and previews are the imagery. Props generated in one art direction. No stock. |
| 6 | Motion that whispers | Mask reveals, count-ups, timecode flicker, door hinge, playhead. No fade-up spam. |
| 7 | Mobile designed | Different layouts per section (see section 11). |
| 8 | Invisible expensive stuff | See PERFORMANCE.md. |

## 3. Color tokens

```
--ink:        #0C0B0A
--ink-raised: #151311
--ink-line:   rgba(233,226,211,0.12)
--paper:      #E9E2D3
--paper-dim:  rgba(233,226,211,0.72)
--brass:      #C8963E
--brass-deep: #A97B2B
--rec:        #E5372D
--steel:      #8A857C
```

Rules:
- Tints and opacities of the 5 base colors only.
- Brass = buttons, active states, focus rings, door frame glow, playhead top cap.
- REC red = REC dot, recording indicator, live states. Never body text. Never large fills except a 2px playhead line.
- Steel = secondary labels, captions, disabled.
- Background is always ink or ink-raised. Paper sections are allowed only as one inverted band (Process section) to create rhythm.

Contrast (verify with a script in Phase 2, target AA):
- paper on ink about 15:1
- brass on ink about 7:1
- ink on brass (button text) about 7:1
- steel on ink about 5:1
- rec on ink about 4.5:1 (borderline: icons, dots, 18px+ bold only)
- paper-dim on ink must stay 4.5:1 or more for body

## 4. Typography

Families (next/font, subset latin, `display: swap`):
- Display: Big Shoulders Display, weights 700 and 800, uppercase, tight.
- Body and accent: Instrument Serif regular for paragraphs, italic for accent words.
- Mono: JetBrains Mono 400 and 500 for timecode, labels, specs, nav, buttons.

Scale (clamp):
```
display-xl: clamp(4rem, 13vw, 11rem)   lh 0.84  tracking 0.005em
display-l:  clamp(3rem, 8vw, 7rem)     lh 0.88
h2:         clamp(2.25rem, 5vw, 4.5rem) lh 0.92
h3:         clamp(1.5rem, 2.4vw, 2rem)  lh 1.05
body-l:     clamp(1.25rem, 1.6vw, 1.5rem) lh 1.4  (Instrument Serif)
body:       1.125rem lh 1.5
label:      0.75rem  mono uppercase tracking 0.14em
timecode:   mono tabular-nums
```

Rules:
- One italic serif accent word per heading at most. Example: "Turning potential into *brands.*"
- Titles uppercase in Big Shoulders. No title in serif except accent words.
- Never center long paragraphs. Max measure 60ch.
- Numbers always tabular mono.

## 5. Spacing and grid

- Base unit 4px. Use 8, 16, 24, 32, 48, 72, 112, 168.
- Container max 1440px. Gutter `clamp(20px, 4vw, 64px)`.
- Section vertical padding `clamp(96px, 14vw, 200px)`.
- Grid: 12 columns desktop, 8 tablet, 4 mobile.
- Borders are 1px `--ink-line`. Film-frame corners (small L-shaped brackets) mark featured frames.

## 6. Components

- **Nav:** top bar. Left: PU monogram + live timecode clock (mono). Right: Work, Timeline, About, Contact, "Book a project" (brass). Mobile: bottom sticky bar, 3 items + "Book a project".
- **Button primary:** brass fill, ink text, mono uppercase, 14px 22px, 2px radius. Hover: brass-deep + 2px lift. Focus: 2px paper outline offset 3px.
- **Button ghost:** 1px paper-dim border, paper text.
- **Tag:** mono label, 1px border, no fill.
- **ProjectCard:** poster 16:9 (or 9:16 / 1:1 per data), film-frame corner brackets, bottom row: title (display), category + year (mono), role. Hover: preview loop plays, 4deg max tilt, brackets brighten brass.
- **Door:** tall wooden door in frame. Brass handle. Number plate "01" mono. Label plate with category name.
- **Timeline:** ruler with timecode ticks, tracks V1, V2, A1 as rows, clips are project blocks (poster thumbnail strip inside), playhead red 2px line with brass top cap, transport (prev, play, next) generic icons, monitor above with safe-area guides.
- **Player modal:** full screen ink, custom controls (play, scrub, time, mute, fullscreen), no browser chrome, ESC closes, focus trapped.
- **Slate:** clapperboard with fields SCENE / TAKE / ROLL / DIRECTOR (used in preloader, About, Contact accents).
- **Contact sheet:** photo grid with film border, frame numbers (07A, 08, 09A) in mono.
- **Marquee ticker:** category words scrolling slowly, paused on hover and for reduced motion.
- **Form field:** underline only, mono label above, paper text, brass focus line, error in REC red with icon (not color alone).

## 7. Motion

Easing:
```
out:    cubic-bezier(0.2, 0.7, 0.1, 1)
inOut:  cubic-bezier(0.7, 0, 0.2, 1)
steps:  steps(2) for timecode flicker
```
Durations: 200 (hover), 400 (UI), 800 (reveal), 1200 (hero and doors).

Moves:
- **Line mask reveal** for headings: each line clips and slides up. Stagger 60ms.
- **Count-up** for numbers on first view, 1.2s, out easing.
- **Timecode flicker:** last digit pair ticks with steps(2). Never on body text.
- **Door:** hinge rotateY up to -78deg, easing inOut, 900ms. Light spill grows from inside.
- **Playhead:** scroll-linked, no easing lag over 120ms.
- **Parallax:** max 40px, only on posters and props.
- **Hover tilt:** max 6deg, only ProjectCard and Door.
- Banned: fade-up on every block, bounce, spring overshoot, spin on hover, auto-play carousels.
- Lenis smooth scroll, lerp 0.1, disabled for reduced motion.
- Reduced motion: no tilt, no parallax, no hinge animation (door cross-fades), reveals become 200ms opacity.

### Signature effects (chosen from the reference reel, see docs/EFFECTS.md)
- **Letter Portal (5b):** after the hero, the word POTENTIAL fills the screen with the reel showing through the letters. Scroll zooms through the stem of the I into the reel, which becomes the Showreel section. Desktop: 220vh pinned. Mobile: 160vh, smaller zoom. Reduced motion: no pin, word then reel.
- **Raw to Graded lens (5f):** in About/Process, a frame shown flat (LOG look). The cursor (or drag on mobile) opens a soft round lens that shows the graded frame. Needs one raw + graded frame pair from the client; placeholder uses a CSS desaturate filter on the same poster. Built (5f): `components/process/GradeLens.tsx`, data in `site.json` → `grade` (raw, graded, alt). Fine pointer: soft lens follows the cursor. Touch and reduced motion: before/after slider. "Show graded" button for keyboard.
- **Film flutter (5d):** work cards skew up to 3deg with scroll velocity (Lenis), spring back. Off for reduced motion.
- **Film tunnel (5g, desktop only):** a 1.2 s warp through work posters as the entry to Selected Work. Only if budgets allow. Built (5g): CSS 3D rings of 18 posters in a 150svh sticky band (`components/work/FilmTunnel.tsx`), ends on "Tools in. Story out." with 8 generic tool tiles (`ToolRow.tsx`), static on mobile and reduced motion. Nav links to #work skip it. The tunnel itself is hidden on mobile and reduced motion.
- **Polish (5g):** count-up stats (`CountUp`), `.tc-flicker` on timecodes, `.light-leak` on hero and preloader, door sounds synthesized with Web Audio in `lib/sfx.ts` (0 KB files, sound OFF by default).
- **Gear backdrop (5d):** line-art set props (camera, lens, battery, card, mic, headphones, canister, safe-area marks, waveform, tripod, slate, monitor) behind ink sections at 11% paper / 16% brass. Generic shapes, no brands. Drifts 60px with scroll (CSS view timeline), static on reduced motion. Fewer on mobile. Code: `components/backdrop/`.
Skipped: Gravity, Flavor Spin, Page Road, Exploded View (off-brand or over budget).

### Reference notes (sudhanshu.me, structure only, nothing copied)
- Work grid gets a format toggle, 9:16 vs 16:9, next to the category filter (5d).
- Stats read as outcomes, not years: videos shipped, views, hook rate. Needs real numbers from Piyush.
- Contact gets 3 short reassurance lines (reply time, invoicing currency, NDA). Only after Piyush confirms each one.
- Process stays at 6 steps but each step names the outcome, not the tool.
- Client plates: real names only, no logos without permission.

## 8. Cursor

Desktop, fine pointer only. A 12px brass dot that sits exactly under the pointer, no trailing. Over links, buttons and cards it opens to a 40px ring. No boxes, no labels. System cursor stays on form fields, in dialogs and for reduced motion. Touch: none.

## 9. Imagery and 3D look

Props: film reel, clapperboard, vintage camera. Matte black metal, brass details, worn leather, subtle scratches. One consistent generator prompt style (see ASSETS.md). No glossy plastic.

Doors: dark walnut wood texture, brass handle and number plate, soft light spilling from the gap when opening.

Photos of Piyush: one grade for all. Warm shadows, slightly lifted blacks, paper-toned highlights, light grain, soft vignette. Only crop and grade, never alter the face. Frame inside film border with frame numbers.

Posters: untouched client work. Add only frame brackets and caption.

Screen effects (cheap, not postprocessing):
- Film grain: tiled noise PNG overlay (about 20 KB), opacity 0.06 to 0.1, `mix-blend-mode: overlay`, animated by steps() shifting background-position at 8fps.
- Light leak: two soft radial gradients in brass and rec at 6% to 10% opacity, drift slowly on hero and preloader only.
- Vignette: radial gradient overlay, 25% to 35% at edges.
- Not overdone: if you notice the effect first, reduce it.

## 10. Copy tone

Short, dry, confident. Film vocabulary used lightly.
- Hero: "Turning potential into *brands.*" / "Video editor & AI video, working worldwide."
- CTA: "Book a project"
- Doors label: "Step inside"
- Work: "Selected work"
- Timeline: "The cut" (label), "Drag to scrub"
- About: "Behind the cut"
- Process: "How a project runs" with steps: Brief, Assembly, Rough cut, Fine cut, Grade and sound, Delivery.
- Contact: "Let's roll." / "Tell me about your project."
- Errors: plain and specific.
- No filler words: "passionate", "seamless", "cutting-edge".

## 11. Section layouts

### Preloader (about 2.2s, min 1.8 max 3.0 tied to real load)
Black. Timecode `00:00:00:00` and REC dot top-left. Leader circle sweep with crosshair, 3, 2, 1 flick. Slate claps with "PIYUSH UPADHYAY / TURNING POTENTIAL INTO BRANDS." White flash, hero rack-focuses into view. SVG + CSS + GSAP only. Plays on every full page load (client request, 2026-12-07). Skip button always. Reduced motion: simple fade, sound off.

### Hero
Desktop: the studio photo fills the full width, toned towards ink and brass with natural skin, dark empty left third for text, fading into ink at the bottom. Name and city label, headline, sub-line, two CTAs and client names sit on the dark left side and never cross the face. No frame, HUD, props or canvas over the photo.
Mobile and portrait tablet: photo on top, cropped to Piyush and the mic, fading into the headline below.
Photo is made by `scripts/grade-hero.mjs`.

### Showreel + stats
Large 16:9 reel card, click opens player. Beside it: 3 count-up stats (placeholders flagged in data: projects delivered, years, countries). No fake client logos.

### Worked with (trust strip)
Label "Worked with". A row of name plates, not logos: each plate is a 1px ink-line box with the client name set in Big Shoulders 700 uppercase, country and format in mono below (e.g. "US · ADS"). Real logos only with written permission, shown monochrome paper at 60% opacity, same plate size. Desktop: 5 plates per row, 2 rows max. Mobile: horizontal snap row, 2.5 plates visible. Placeholders read "CLIENT 01 · SAMPLE" and are hidden in production. Never invent brand names.

### Film strip (work everywhere)
A full-bleed strip of work posters with sprocket holes top and bottom (ink-raised band, paper-dim holes). Posters only, never video. Slow drift (60s loop), paused on hover and for reduced motion. Each frame links to its project. Used twice: under the Showreel and above Contact. Mobile: same strip, smaller frames (120px tall).

### Doors (3D canvas 2)
Five doors in a shallow arc inside one dark hall, brass numbers 01 to 05, category plates. Cursor near a door: frame glows brass, door cracks open 8deg. Hover: opens fully, preview plays inside (video texture only on the active door, others show poster). Click: opens work modal for that category (grid of its projects). Keyboard: arrow keys move focus, Enter opens. Screen reader: list of 5 links.
Mobile: horizontal snap carousel, one door centered, tap to open, 2.5D with CSS transform, no WebGL.

Below the doors: "Behind the doors", an edit decision list (EDL) of the 5 services. Each row: number (mono), category (display), formats (mono: 9:16, 16:9, 1:1), typical length, what is included (serif), and a "See work" link. Rows are the accessible list of door links. Mobile: rows stack into cards, number and formats on one line.

### Selected Work
Filter bar (All + 5 categories) in mono. Grid: 12 columns, mixed aspect ratios supported (16:9, 9:16, 1:1), generous gaps. Cards per ProjectCard. 9 cards first, "Load more" reveals next 9. Click opens case-study modal: video player, brief, role, tools, result, related projects.
Mobile: single column, card nearest viewport center plays preview, others posters.

### Timeline
Sticky section. Top: program monitor (16:9, safe-area guides, timecode). Below: ruler and tracks V1, V2, A1. Clips are projects, widths by duration. Scroll moves playhead horizontally; the clip under the playhead loads into the monitor (poster, then preview, full on click). Transport buttons and spacebar work. Keyboard: left/right arrows step clips.
Mobile: monitor sticky at top, tracks become a vertical list of clips, tap a clip to load it. No horizontal scroll hijack.
Built (5e): CSS sticky inside a 320svh wrapper, no GSAP pin, Lenis stays the only scroll owner. Playhead fixed at 38% of the track area, tracks slide under it. Drag on tracks, click a clip, arrows and Space all seek by scrolling the page. Clip widths: sqrt(seconds) x 28, 140 to 440 px. Monitor preview starts 350 ms after the clip settles; a tap on Play forces it even on slow networks. Reduced motion: no tall wrapper, clicks and keys move the playhead directly, no autoplay.

### What clients say
Compact paper-coloured band between the dark sections, so it stands out without being tall. Up to 4 short quotes, Instrument Serif, company in display, role in mono, "TAKE 0N" on top. No stars unless the client gave a rating. Entries with `placeholder: true` show a "Draft" tag in dev and never ship. Mobile: swipe row.

### About: Behind the cut
Contact-sheet grid of Piyush's photos, one large portrait, two or three smaller. Short bio (3 to 4 sentences, serif body-l). Slate with Name / Role / Based in / Available. Philosophy line in display.

### Process / Skills
Single paper-colored band (inverted). Six steps as horizontal strip on desktop, vertical list on mobile. Below: skills as plain text columns: Editing, Color, Sound, Motion, AI video. Software names typed as text, no logos.

### Contact
Left: "Let's roll." + short text + WhatsApp and email buttons. Right: "Book a project" form: name, email, project type (select of 5 categories + other), budget range, timeline, message. Honeypot, rate limit, success state as slate "TAKE 1 - SENT".
Footer: monogram, socials as text, copyright, credits link.

## 12. Accessibility

- Semantic landmarks: header, nav, main, section with aria-labelledby, footer.
- Visible focus ring (brass) on every interactive element.
- Skip to content link.
- Doors and timeline fully keyboard-operable.
- Video: captions placeholder track support, mute by default, no autoplay with sound.
- Motion respects `prefers-reduced-motion`.
- Minimum hit area 44px.
- Status messages via `aria-live`.
- Meta: title, description, OG image, Twitter card, canonical, JSON-LD (Person + ProfessionalService), sitemap, robots.

## 13. Banned

Inter, Roboto, system-ui as display. Purple or blue gradients. Glassmorphism. Emoji in UI. Stock icon packs as decoration. Adobe or any editor brand names or logos. AOS or fade-up on every element. Fake logos, fake testimonials. Auto-playing carousels. Sound auto-on.
