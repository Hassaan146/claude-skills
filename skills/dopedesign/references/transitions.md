# Section handovers, element motion and motion blur (GSAP)

A site is not a presentation deck. What makes it stand out is how one section leads into the next, how its elements move, and how fast motion blurs.

Read this at step 4 (the direction names a handover for every section break) and at step 5 (build them first, right after the signature moment).

## 1. The page is one continuous move, not slides

- Every section break is a **handover**: something from this section carries, pulls, zooms or folds into the next. A section that just ends and the next fades up is a slide deck. That is the failure.
- Name a handover for **each** break in the direction (line 11, **Handovers**: `handovers = hero→work: pull-in · work→about: zoom-through · …`). Use at least three different handovers on a page; never the same one twice in a row.
- Handovers are scrubbed to scroll (ScrollTrigger `scrub: 0.6` to `1`, usually `pin: true` on the outgoing section for 80-150% of the viewport) so the visitor drives them. The weight comes from the scrub lag plus the eases inside the timeline.

## 2. The handover menu (bank slot `transition`)

| Handover | What the visitor sees | GSAP recipe |
|---|---|---|
| **Pull to centre with depth** (`transition.pull-in`) | Elements of the next section fly in from the edges and from behind the camera, converge on the centre and settle into their layout; the outgoing section recedes (scale 0.85, dims). | Wrapper `perspective: 1200px`. Pinned timeline: incoming items `fromTo({x: edge, y: edge, z: -800, rotationY: ±25, opacity: 0}, {x: 0, y: 0, z: 0, rotationY: 0, opacity: 1, ease: "power3.out", stagger: {each: 0.04, from: "edges"}})`; outgoing `to({scale: 0.85, filter: "brightness(0.6)"})` in parallel. Motion blur on the incoming items (section 4). |
| **Zoom into a character** (`transition.zoom-through`) | The camera dives into one letter, the logo's counter or an object; its inside becomes the next section. | Pin the section; scale the chosen glyph (its own span, `transform-origin` on the counter's centre, find it with `getBBox`) from 1 to 40-80 on `ease: "power2.in"` while the rest of the line fades; the next section sits behind with `clip-path: circle()` growing from the same point. Switch the glyph to an SVG path before 10× so it stays sharp. |
| **Fractional flip** (`transition.fold-flip`) | The screen tips over like a page or a card, a fraction at a time as you scroll: the next section is printed on its back or waiting behind it. | Section in a `perspective: 1600px` parent, `transform-origin: 50% 100%` (or top); scrub `rotationX: 0 → -90` (or `rotationY` for a sideways turn) while the next section comes up from `rotationX: 90 → 0`. Shade the turning face with a gradient overlay whose opacity follows the angle. Never past the angle where text mirrors. |
| **Screen becomes the device** (`transition.screen-to-device`) | The full-bleed scene shrinks and rounds into a phone or laptop screen and the story carries on inside. | Flip or a scrubbed timeline on `scale`, `borderRadius` and a device frame fading up. |
| **Mosaic dissolve** (`transition.mosaic`) | The section breaks into tiles that cascade and clear onto the next. | Grid of divs or a shader; `stagger: {grid: "auto", from: "random"}`. |
| **One set re-forms** (`pattern.formations`) | The same objects rearrange from one layout to the next: ring, wall, grid, scatter. | Flip plugin or one pinned timeline per formation. |
| **Shared element** (`transition.shared`) | An image or word from this section grows into the next section's hero. | `Flip.getState` → move node → `Flip.from(state, {duration: 1, ease: "power3.inOut", absolute: true})`. |
| **Page peel / crumple** | The page curls or crumples away onto the next. | WebGL plane or a clip-path diagonal fallback. |

Pick by the brand's object and verb, as with the signature moment: a drink pours into the next section, a camera brand zooms through a lens, a publisher turns a page.

## 3. Every element moves, not only the text

Text reveals alone read as a template. Each section has at least one **element move** beyond its heading: images, product shots, shapes, cards-without-borders, icons, logos, dividers, numbers, the nav.

- Images: clip-path reveal plus a slow inner scale (1.15 → 1) scrubbed, or parallax at a different depth from the text.
- Objects: enter with depth (`z`, `rotationX/Y`), anticipation (a small move back first) and an overshoot that settles (`back.out(1.4)`, `elastic.out(1, 0.6)` only for playful brands).
- Groups: staggered from a meaningful origin (`from: "center"`, `"edges"`, the cursor, the previous section's anchor), 30-90ms each.
- Idle life: one slow loop per screen (drift, breathing scale, rotation) so nothing is frozen, paused when off screen.
- The pointer: one element per screen answers it (`gsap.quickTo` on x/y/rotation, 0.4-0.8s, `power3.out`).

## 4. Motion blur: a priority

Fast-moving objects blur along their path. It is what makes motion read as smooth and expensive instead of stepping.

- **Directional blur from velocity (default).** Put one SVG filter per moving group: `<feGaussianBlur stdDeviation="0 0">`. In a `gsap.ticker` callback (or `onUpdate`), read the element's velocity (`InertiaPlugin.getVelocity`, or the delta of its `x`/`y` since the last frame) and set `stdDeviation` to `[min(|vx| * k, 24), min(|vy| * k, 24)]` with `k ≈ 0.02-0.04`, then ease back to 0 when it stops. Blur is along the direction of travel only.
- **Scroll velocity blur.** For things that ride the scroll, read `ScrollTrigger.getVelocity()` or Lenis `velocity` and apply the same filter, or `filter: blur(npx)` with `n = clamp(|v| / 600, 0, 6)` for a cheap, non-directional version.
- **Ghost smear.** For a hero object on a big move: 3-5 copies behind it at opacity 0.35, 0.2, 0.1, lagging 1-3 frames (`gsap.quickTo` with rising `duration`), each blurred a little more.
- **In WebGL.** Sample the texture along the velocity vector (6-10 taps) in the fragment shader.
- Rules: blur only while moving and only on objects, never on body text being read (rule 12); cap at 24px; reduced motion turns it off. Check fps (rule 11): a blur filter on a huge layer is expensive, so blur the element, not a full-screen wrapper.

## 5. GSAP is required: the senior-studio standard

- **GSAP for all choreographed motion**: `gsap` + ScrollTrigger, plus SplitText, Flip, CustomEase, Observer, InertiaPlugin and MotionPathPlugin as needed (all free since 2025). CSS transitions only for hover micro-states; no AOS, no Framer Motion, no hand-rolled `requestAnimationFrame` choreography.
- **Lenis on GSAP's ticker** (`lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)`), lerp 0.08-0.12.
- **Timelines, not loose tweens.** One timeline per section and per handover, with labels; positions with `"<"`, `"-=0.2"` so moves overlap. Nothing waits for the previous move to finish completely.
- **Eases.** Entrances `power3.out`, `power4.out` or `expo.out`; handovers `power2.inOut`, `expo.inOut`; exits `power2.in`; a `CustomEase` for the brand's signature curve. Never `linear` (except loops and scrubs) and never the 300ms default `ease`.
- **Durations.** Small UI 0.25-0.45s; element entrances 0.6-1.1s; hero and handovers 1.2-2s or scrubbed; staggers 0.02-0.09s.
- **Transforms and opacity only** (plus `filter` for blur and `clip-path` for reveals), `force3D: true`, `will-change` only while animating. Never animate `top`, `left`, `width`, `height` or `margin`.
- **`gsap.matchMedia()`** for breakpoints and `prefers-reduced-motion` (reduced: no scrub pins, no blur, fades of 0.2s). Kill and rebuild on resize; call `ScrollTrigger.refresh()` after fonts and images load (`document.fonts.ready`).
- **`autoAlpha`** instead of opacity for hidden elements, so they can't be clicked or tabbed while invisible.
