# Motion system: the default stack and pattern library

## Two layers

A good site has **one signature moment plus a living layer everywhere**: every link and button has its own small move, every heading arrives letter by letter or line by line, the hero answers the hand, the footer is a destination, and pages hand over to each other. A great moment on a dead page is not enough. The layer is required; its form is picked per site (`page-choices.md`), so two sites never share the same layer, footer and border.

## Default stack

| Layer | Default |
|---|---|
| Timeline, scroll | **GSAP 3.13+ with ScrollTrigger** (SplitText, CustomEase, Flip and Draggable are free since 3.13) |
| Smooth scroll | **Lenis**, driven by `gsap.ticker` |
| Text | **SplitText** (chars, words, lines with masks) |
| Page transitions | **View Transitions API** (Astro `<ClientRouter />`), Barba on non-Astro sites |
| Illustrated loops | **Lottie** (or Rive) for drawn characters and icons |
| Shaders | a small GLSL canvas for one surface (a colour-field footer, image distortion; never a glow or soft particles, rule 0d), rendered at half resolution |
| 3D | three.js only for the literal product (see `3d-product.md`); most sites are better without it |
| Framework | **Astro** for marketing sites; keep the framework the project already has |

Do not reach for Framer Motion in an Astro site; GSAP does all of it with one loop.

## Eases

Which of these a site uses is set by its motion voice (`page-choices.md`): `snap`, `glide`, `liquid`, `mechanical`, `physical`, `kinetic-type`, `hand-drawn` or `still`. Don't run every site on `expo.out`.

| Use | CSS | GSAP |
|---|---|---|
| Arrivals, reveals | `cubic-bezier(0.16, 1, 0.3, 1)` | `expo.out` / `CustomEase "0.16,1,0.3,1"` |
| Soft out | `cubic-bezier(0.22, 1, 0.36, 1)` | `power4.out` |
| UI, panels | `cubic-bezier(0.32, 0.72, 0, 1)` | `CustomEase "0.32,0.72,0,1"` |
| Quart out | `cubic-bezier(0.165, 0.84, 0.44, 1)` | `power3.out` |
| Deliberate in-out | `cubic-bezier(0.65, 0, 0.35, 1)` / `(0.65, 0.05, 0, 1)` | `power3.inOut` |
| Overshoot (small UI only) | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `back.out(1.7)` |
| Spring press (CSS) | `linear(0, 0.574 7.6%, 0.838 11.9%, 0.946 14.2%, 1.029 16.5%, 1.089 19%, 1.126 21.5%, 1.142 24.5%, 1.137 27.9%, 1.117 31%, 1.051 38.6%, 1.022 42.6%, 1 47%, 0.987 51.6%, 0.984 58.8%, 1.001 81.3%, 1)` over 450ms | |

Never ship `ease`, `ease-in-out` or `linear` as a UI curve.

## Setup (Astro)

```ts
// src/scripts/motion.ts: one loop for everything
import { gsap } from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText"; import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
CustomEase.create("out", "0.16,1,0.3,1"); CustomEase.create("ui", "0.32,0.72,0,1");
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const lenis = reduce ? null : new Lenis({ duration: 1.15 });
if (lenis) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
```

Wait for `document.fonts.ready` before splitting text.

## Pattern library

Use the genre file to pick which ones. Every site gets a hover move, a heading entry and a payoff footer, but **which** ones is a per-site choice from `page-choices.md` (1, 2 and 9 below are one option each, not the default), and the eases come from the site's motion voice. The rest are chosen per genre. Each needs a reduced-motion state (the final frame, no movement) and a touch fallback (no hover on phones).

1. **Text roll on hover**. Every link and button label is split into chars, with a duplicate line below inside an `overflow: hidden` mask. On hover the chars roll up one line, staggered 12-18ms, 400-500ms, `power3.out`. The button body itself scales on the spring `linear()` above (to 0.96 on press), and its background fills from the cursor's side over 750ms on `(0.32,0.72,0,1)`.
2. **Split reveals** (everywhere). Headings arrive by line (`SplitText` `type: "lines", mask: "lines"`), `yPercent: 110 → 0`, 900-1100ms, `expo.out`, stagger 80ms, triggered at `top 85%`. Display words can arrive by char with a slight `rotate: 6deg`. Never fade a heading in as a block.
3. **Reactive headline**. Each char of the hero headline is its own span; on pointer move, each char's blur (0 to 1.8px) and colour (ink to accent) follow its distance to the pointer, eased with `gsap.quickTo` (0.4-0.6s). No blurred glowing copy behind the line (rule 0d): the colour and weight change carry it. With variable fonts, drive `wght` or `wdth` instead of blur. At rest the line is sharp.
4. **Scripted cursor demo**. A real HTML rebuild of the product UI, with a fake cursor (SVG arrow, 22px, soft shadow) that a GSAP timeline drives: glide on `power2.inOut` 0.7-1.1s with a slight arc (`motionPath` or two tweens offset), press (`scale: 0.88`, 120ms) and the UI responds (toggle flips, row highlights, text types in at 35-60ms per char, a toast slides in). Loops while in view, pauses out of view, holds 1.2s on the result. Label it "Demo".
5. **Live notification corner**. A small fixed pill (top centre or bottom left) that shows one live event at a time ("billing-07 held · 2s ago"); new events push the old one up and out (`yPercent: -100`, 500ms, `(0.32,0.72,0,1)`). Hover or tap expands it into a short list, like a phone's island. Real or clearly sample data only.
6. **Image hover link slide**. On a large image, hovering slides in a bar from the bottom edge ("See more ↗", "Instagram ↗") over 500ms `power3.out`, while the image scales 1.0 → 1.04 over 1.2s. The image is the button.
7. **Hold to act**. The cursor becomes a ring with a label ("Hold to open"); pressing fills the ring (`strokeDashoffset`) over 0.9-1.2s; release before full rewinds at 2x speed; full triggers the action with a short flash. For moments with commitment: enter a drop, reveal a price, start a demo. Keyboard: hold Space or Enter.
8. **One object set, many formations**. Instead of a new graphic per section, keep one set of objects (posters, cards, product shots) on a long pinned stage and morph them between formations as you scroll: scattered → ring → grid → stack → inside a device frame. Use `Flip` or precomputed positions in one scrubbed timeline. Labels and edge ticks (a ruler) show progress. This is one of the strongest patterns here.
9. **Footer as a destination**. This is the `under-reveal` footer; `page-choices.md` lists eleven others, and consecutive sites must not share one. The footer reveals from under the page (main has `margin-bottom: 100svh`-ish, footer is `position: sticky; bottom: 0` or fixed behind), and something in it reacts: a giant wordmark whose letters swell (`wdth`/`wght`) or lift near the pointer, a slow aurora shader in the brand colours, or a burst of product widgets just above it. The last screen is a payoff, not a legal block.
10. **Number flip**. Counters and prices roll digit by digit (each digit a column of 0-9, `yPercent` to the target, 800ms, stagger 40ms from the right).
11. **Intro that lands on the hero**. Under 1.6s: a counter, or the logo filling with the accent as a progress bar, then the hero's split text arrives as the loader leaves. Only on first visit; never a blank wait.
12. **Framed page**. A frame choice, not a default: most sites run `open` or `fields` (`page-choices.md`). The viewport is a frame (8-16px of ground colour, black or white), and sections are rounded colour fields (radius 16-28px) sitting on it, so the page feels overlaid. They are full-width grounds with no border, and nothing inside them is boxed in a padded card (rule 0a). The hero panel can inset on scroll (`clip-path: inset()` from 0 to 12px with radius 0 → 24px). Good for brand, commerce and launch pages.
13. **Names over moving pictures**. A short list of big names; hovering or auto-cycling each name crossfades a looping background video behind it (600ms), the other names dim to 30%.
14. **Page transitions**. Astro `ClientRouter`; the outgoing page's split heading lifts out while a panel in the accent colour wipes (`clip-path`) 600-800ms, and the new heading arrives by line.

## Weight still applies

Read `motion-weight.md`: few bold objects, one focal point per beat, anticipation and settle, hold at the end. The living layer is small and quick (120-500ms) so the signature moment stays the loudest thing.

## Performance budget

- Animate `transform`, `opacity`, `clip-path` and `filter` on small elements only. Per-char blur is fine on one headline (15-40 spans), not on paragraphs.
- Shaders render at half resolution (a canvas at 0.5x its CSS size) and pause out of view.
- Use `gsap.quickTo` for pointer-driven values; one `pointermove` listener per page.
- Measure with the `?fps` meter at 4x CPU slowdown: target 60 fps, under 5% of frames over 20ms.
