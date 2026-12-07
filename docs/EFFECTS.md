# EFFECTS.md — 10 website effects (from the reference reel)

Each block below is a standalone prompt. Paste one into any AI chat or coding tool. Each says what the effect is, how it should feel, how to build it, and what to watch for. Stack assumed: React / Next.js + TypeScript. Swap in your own stack if needed.

---

## 1. Particle Scatter

```
Build a "particle scatter" hero effect.

WHAT: A 3D object (e.g. a marble bust) is drawn as ~60,000–90,000 tiny particles instead of a solid mesh. When the cursor moves over it, particles near the cursor get blown away like sand, then slowly drift back to their original positions.

FEEL: Calm, museum-like. Particles return over ~1.2 s with an ease-out. Dark background, warm off-white particles.

HOW:
- three.js + @react-three/fiber. Load a GLB, sample points on its surface with MeshSurfaceSampler (store original positions in a Float32Array attribute "aHome").
- Render with THREE.Points and a custom ShaderMaterial.
- Pass the cursor as a 3D point (raycast onto an invisible plane at the object's depth) into a uniform uMouse.
- In the vertex shader: offset = normalize(pos - uMouse) * strength * smoothstep(radius, 0.0, distance). Add a little curl noise so it looks like wind, not a push.
- For a true "return" feel, run a GPGPU ping-pong (positions + velocities in float textures) with a spring back to aHome. Simpler fallback: lerp the offset back in the vertex shader using a uTime-decayed uniform.
- Point size attenuated by depth, gl_PointSize ~1.5–2.5 px, additive or normal blending.

PERFORMANCE: frameloop on demand when idle, dpr max 1.5, cap particles at 40k on mobile or replace with a static image. Respect prefers-reduced-motion (show still render).
```

## 2. Blueprint Reveal (cursor lens)

```
Build a "blueprint reveal" effect.

WHAT: The hero shows a blueprint line drawing of a building (white lines on blue). Under the cursor, a soft, blobby hole reveals the real finished photo underneath. The hole wobbles organically and trails slightly behind the cursor.

HOW:
- Stack two full-size images in one container: bottom = real photo, top = blueprint.
- Mask the top layer with a canvas or SVG mask: draw a soft circle at the smoothed cursor position each frame (lerp 0.15). For the organic edge, draw 3–5 overlapping circles offset by simplex noise over time, then blur the mask 12–20 px.
- Apply via CSS mask-image: url(canvas.toDataURL()) is too slow, so instead render the photo in a WebGL plane and do the mask in a fragment shader: alpha = smoothstep(r, r - feather, distance(uv, mouse) + noise(uv*3.0 + time)*0.05).
- On mouse leave, shrink the radius to 0 over 400 ms.

MOBILE: Tap and drag to reveal, or auto-animate the lens along a path. Reduced motion: show a before/after slider instead.
```

## 3. Gravity Page

```
Build a "gravity page" effect.

WHAT: A normal landing page (headline letters, badges, product cards). On one click, every element detaches and falls with real physics, bouncing and piling at the bottom of the viewport. The user can then grab and throw the pieces around.

HOW:
- Use matter-js (2D physics). On trigger, for each target element: read its getBoundingClientRect, create a matching rectangle body (or circle for round badges), and set the element to position:absolute at the same spot.
- Each frame, copy body.position and body.angle to the element's transform: translate(x - w/2, y - h/2) rotate(angle rad).
- Add static walls (floor, left, right) sized to the viewport. Add MouseConstraint for drag and throw.
- Split the headline into individual letters (one span per letter) so letters fall separately.
- Add a "Reset" button that tweens every element back to its original transform.

PERFORMANCE: Under 80 bodies. Pause the engine when the tab is hidden. Not on reduced motion.
```

## 4. Exploded View

```
Build a scroll-driven "exploded view" of a product (e.g. a mechanical watch).

WHAT: The product sits assembled in the center. As the user scrolls, it comes apart: each part slides out along one axis with a small gap, and labels appear under each part (case back, movement, dial, hands, glass). Scrolling further snaps it back together.

HOW:
- three.js + R3F. Use a GLB whose parts are separate named meshes. Store each part's assembled position and an "exploded" offset along the X axis (or the product's own axis).
- Pin the section with GSAP ScrollTrigger (pin: true, scrub: 1). Map scroll progress 0→0.5 to explode and 0.5→1 to reassemble, with a slight stagger per part.
- Rotate the whole group ~25° on Y while exploding so depth reads.
- Labels: HTML overlays positioned with drei <Html> on each part, fading in after 70% of the explode.
- Studio lighting: one key, one rim, environment map at low intensity.

MOBILE: Same effect with fewer parts or a pre-rendered image sequence. Reduced motion: show the exploded still.
```

## 5. Jelly Scroll

```
Build a "jelly scroll" effect on an image grid.

WHAT: When you scroll fast, the image cards bend and stretch like jelly in the scroll direction. When scrolling stops, they settle back to flat with a soft wobble.

HOW:
- Get scroll velocity from a smooth-scroll library (Lenis: lenis.velocity) or compute it from deltaY per frame.
- Smooth it: v = lerp(v, target, 0.1).
- CSS-only version: apply transform: skewY(v * 0.05deg) scaleY(1 + abs(v) * 0.0008) to each card, clamped to ±6deg.
- True bending version: render images as WebGL planes with many segments (32x32). In the vertex shader: pos.y += sin(uv.x * PI) * uVelocity * 0.002, so the middle of each card lags behind its edges.
- Settle with a spring (stiffness 120, damping 14) for one small overshoot.

RULES: Max bend should feel playful, not broken. Turn off for reduced motion.
```

## 6. Page Road

```
Build a "page road" scroll effect.

WHAT: The page content lies flat on a road that stretches toward a horizon with a sunset. As you scroll, you "drive" forward along the road: headlines and image panels pass under you, and huge type painted on the road scrolls toward the viewer.

HOW:
- One fixed full-screen scene. CSS 3D: a container with perspective: 800px; the "road" is a tall element rotated rotateX(70deg) with transform-origin at the bottom.
- Scroll progress (GSAP ScrollTrigger scrub on a tall spacer, e.g. 500vh) drives translateY of the road content, so items move from the horizon toward the camera.
- Background: gradient sky plus layered mountain silhouettes (SVG) with slight parallax.
- Fade content in near the horizon (opacity from distance) so it doesn't pop.
- WebGL alternative: plane geometry with a canvas texture of the page, camera moving along -Z.

MOBILE: Shorter scroll distance. Reduced motion: normal vertical page.
```

## 7. Flavor Spin

```
Build a "flavor spin" product section.

WHAT: One product (e.g. a hot sauce bottle) sits in the center. Each scroll step spins the bottle 360° and swaps it to the next variant (Mild → Hot → Reaper). At the same time, the whole page background color, the giant word behind the bottle, the floating chili decorations and the stats change to match.

HOW:
- Data array of variants: { name, color, bg, label, stat }.
- Pin the section with ScrollTrigger; split scroll into N steps (snap: 1 / (N-1)).
- On step change: GSAP timeline that rotates the bottle on Y (3D model, or a 24-frame image sequence), swaps the label texture at the midpoint (when the bottle is side-on), and tweens the CSS variable --bg on the section.
- Giant background word: split letters and stagger them out and in (y: 40, opacity).
- Decorations: 6–8 absolutely positioned images with small random rotation and float.

RULES: One state change per scroll notch. Dots indicator for the current variant. Keyboard: arrow keys change variant.
```

## 8. Photo Tunnel

```
Build a "photo tunnel" effect.

WHAT: The user flies through an endless tunnel built from their own photos. Photos are arranged in rings around the camera, fading into the dark center. Scrolling moves forward at warp speed with motion streaks; the year label changes as you pass through time.

HOW:
- three.js + R3F. Create ~12 rings of 10–12 planes each. Each plane sits on a cylinder: position = (cos(a)*R, sin(a)*R, -ringIndex*depth), rotated to face the center.
- Scroll (or wheel) drives camera.position.z. When a ring passes behind the camera, move it to the back of the tunnel (infinite loop) and assign the next photo texture.
- Speed streaks: in the fragment shader, stretch UVs along the radial direction by uSpeed, or add a radial-blur post pass at high speed.
- Fog to black at the far end. Slight camera roll for drama.
- Texture atlas or KTX2 for photos to keep draw calls low (instanced planes if possible).

PERFORMANCE: Desktop only or small ring count on mobile. Reduced motion: static grid of the photos.
```

## 9. Spiral Gallery

```
Build a "spiral gallery".

WHAT: Photos are wrapped around an invisible 3D helix (spiral staircase shape) on a light background. Dragging rotates the spiral; photos at the back go out of focus and get smaller, photos at the front are sharp. A big serif headline sits in the middle, partly behind and partly in front of the photos.

HOW:
- CSS 3D version: container with perspective: 1200px and transform-style: preserve-3d. Photo i is placed at rotateY(i * 24deg) translateZ(R) translateY(i * stepY).
- Drag (pointer events) sets a target rotation; lerp the actual rotation for inertia. Also allow wheel and touch.
- Depth effect: from each photo's final angle, compute how far it faces the camera; set filter: blur() and opacity from that.
- Headline: put it in the same 3D space at translateZ(0) so photos pass in front of and behind it.
- WebGL version for 40+ photos: instanced planes with a shader that bends each photo slightly to the helix curve.

RULES: Snap to the nearest photo on release. Arrow keys rotate. Clicking a front photo opens it.
```

## 10. Letter Portal

```
Build a "letter portal" scroll effect.

WHAT: The page starts with one giant word (e.g. OUTSIDE) on a plain light background. A landscape photo or video shows only through the letters (text as a mask). As you scroll, the camera zooms into one letter until its inside fills the whole screen, and you land inside the photo, which becomes the next section.

HOW:
- A sticky full-screen section inside a tall spacer (300vh).
- Text mask: use CSS background-clip: text with the image as background, or an SVG <mask> / <clipPath> with the text so you can use a video behind.
- Scroll progress (GSAP ScrollTrigger scrub) scales the word from 1 to ~60, with transform-origin set to the center of the chosen letter's counter (the hole of an O or the gap in a letter), so the zoom goes "through" it.
- Near the end, cross-fade the masked layer to the unmasked full-bleed image, then unpin.
- Precompute transform-origin from the letter's getBoundingClientRect.

RULES: Keep text crisp: scale an SVG, not a bitmap. Reduced motion: a simple cross-fade from the word to the image.
```

---

## How these fit this portfolio (film-studio, ink + brass)

| Effect | Use here | Where | Cost |
|---|---|---|---|
| Letter Portal | Zoom through a letter of "CUT" into the showreel | Hero → Showreel | Low (SVG mask + scroll) |
| Blueprint Reveal | "Raw → Graded" lens: the cursor reveals the graded frame over the flat LOG frame | About or Process | Low to medium |
| Jelly Scroll | Light "film flutter" skew on work cards at fast scroll (max 3deg) | Selected Work | Low |
| Photo Tunnel | Short warp through work posters as the intro to Selected Work | Desktop only | Medium |
| Particle Scatter | Film reel prop made of particles that the cursor scatters | Hero canvas (polish) | High |
| Spiral Gallery | Work posters wrapped on a film-reel spiral, drag to spin | Optional, polish | Medium |
| Exploded View, Flavor Spin, Page Road, Gravity | Do not fit the brand or the budgets | Skip | — |
