# The signature moment

The strongest signal of a memorable site: **one** moving moment that comes from the brand itself. Pages with the same fonts and photos but no such moment are forgettable.

## Find it in four questions

1. **What is the object?** The product, its packaging, its raw material, its mascot, its output (a book, a drop of oil, a ring, an invite, a receipt, a timetable).
2. **What does it do in real life?** Pick a verb: falls, pours, unfolds, fills, tumbles, stacks, turns, prints, scans, blooms, plays out over a day.
3. **What does the visitor control?** Scroll scrubs it (best for stories with stages), a click starts it (best for "enter" moments), load plays it once (best for short brand intros under 2.5s), hover plays it (best for collections).
4. **What is left on screen when it ends?** The moment should land on something useful: the hero, the product, the next section's colour. A moment that ends on nothing is an intro that didn't pay off.

Write it as one sentence: *"As you scroll, the packaging label unbends until its illustration fills the screen as the hero."*

## Proven shapes

| Shape | Example | Good for |
|---|---|---|
| **Drop / pour** | an oil drop falls slowly under the headline onto hand-drawn olives | food, drink, ink, cosmetics, anything liquid |
| **Unfold / unwrap** | an arched label grows and unbends into the full-bleed hero | packaged goods, heritage brands, gifts |
| **Time passes** | a sunlit scene turns to dusk as you scroll, or a day timeline advances | products about rhythm, health, calendars, light |
| **Object per item, page recolours** | 3D books tumble, the page takes each book's colour | catalogues, publishers, product ranges, portfolios |
| **Liquid wipe into a world** | a red field drains to reveal a toy town | explainers, nonprofits, guided stories |
| **Fill as progress** | sunglasses fill red while loading | fashion drops, launches |
| **Scramble to text** | the second headline line resolves from ASCII noise | AI, dev tools, anything "computed" |
| **Word swap** | the last word swaps letter by letter between partner names | integrations, multi-audience products |
| **Stacking panels** | six sticky colour panels stack | events, manifestos, chapters |
| **Spatial field** | drag a field of cut-out garments | collections, archives, second-hand, galleries |
| **Literal metaphor, few heavy objects** | five black slabs (agents) drop in scattered, settle into lanes, then one lifts, hits the orange rail, is held and set back down. (Forty thin wires would tell the same story with no weight.) | abstract B2B products where the UI is dull but the promise is visual ("keep in line", "in sync", "on track") |
| **Take the product apart** | a 3D watch turns to its profile, explodes into seven labelled layers, the top lifts away to show the movement running, it reassembles with weight, then dusk falls and the lume lights. | physical products whose build quality, insides or repairability is the pitch (see `3d-product.md`) |
| **Product demo on art** | a real app window plays on an oil painting | SaaS where the UI is the story |

Do not copy these. Use them to find the shape, then make it from the brand's own object.

## Rules

- **One** hero moment per page. Supporting motion (hovers, reveals, a marquee) stays quiet and fast.
- Few, bold, solid elements beat many thin ones; see `motion-weight.md`.
- It must work without the motion: reduced motion shows the end state, a static poster frame, or a short crossfade.
- It must work on a phone: shorter scroll distance, smaller canvas, no hover-only triggers.
- Under 2.5s if it plays on load, and it never blocks reading or scrolling.
- If it is 3D, it is a solid, lit object from the story. No neon, no wireframes, no particles for their own sake, and nothing glows: no bloom, halos or soft dots (rule 0d).
- Hand-made drawing (SVG paths, a character) is welcome when it is brand-specific.

## Recipes

GSAP + ScrollTrigger is the default engine (see `motion-weight.md` for setup and a full scrubbed timeline). The vanilla versions below are for pages that must stay dependency-free.

### Scroll progress for a pinned stage

```html
<section class="stage" style="height:300vh"><div class="pin" style="position:sticky;top:0;height:100svh">…</div></section>
```
```js
const stage = document.querySelector('.stage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function progress() {
  const r = stage.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
}
let raf = 0;
addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => render(reduce ? 1 : progress())); }, { passive: true });
```
Map `progress()` to stages with a small helper: `const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));` then ease each segment. Prefer CSS custom properties (`el.style.setProperty('--p', p)`) and let CSS do transforms and colours.

CSS scroll-driven animations (`animation-timeline: view()` / `scroll()`) are fine as progressive enhancement; keep the JS fallback because Safari support lags.

### Page recolours per item

Give each item `data-ground` and `data-ink`. An IntersectionObserver with `rootMargin: '-50% 0px -50% 0px'` sets `--ground` and `--ink` on `<html>`; `transition: background-color 600ms cubic-bezier(0.22,1,0.36,1)` does the rest. Check contrast for every pair.

### Drop and bloom (liquid)

SVG drop path animated with the Web Animations API along `translateY`, `scaleY` stretching on the fall (1 → 1.15), a squash on impact (scaleX 1.3, scaleY .7, 120ms), then a circle with an SVG turbulence filter scaling from 0 to cover. Keep the turbulence filter off on low-end devices (`navigator.hardwareConcurrency <= 4`), fall back to a plain circle.

### Scramble reveal

Replace each character with random glyphs from a small set (`.+˚x#%`) and settle left to right over 600-900ms. Keep the real text in the DOM (use `aria-label` on the element) so screen readers get the words.

### Sticky stacking

Each panel `position: sticky; top: 0` with increasing `z-index` and its own colour. No JS. Add a 4-8px offset per panel (`top: calc(var(--i) * 8px)`) if the stack should show edges.

### Headline object

An inline-block element sized in `em` (`height: .8em`) placed between words, with its own tiny loop or a hover state. Make sure the line still wraps sensibly at 320px wide.
