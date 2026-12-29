# Apple-style SaaS: opt-in only

**Use this file only when the brief asks for an Apple look** ("make it look like Apple", "apple.com style"). Then pass `--apple` to `bank/combine.mjs`, which puts this file's layout (`object-to-interface`) and palette (`apple-grey`) first and lets the floating pill come up. Otherwise it is not read, or every SaaS site comes out alike. The craft that every SaaS site keeps is in `genres/saas.md` ("The craft bar"); the look below is for Apple-look briefs only. When it is used, read it with `genres/saas.md`; where the two differ, this file wins.

## The logic (copy this, not the look)

1. **The product is hardware.** Find the one shape the product's data already has (a timeline bar, a message, a node, a row) and build it as a solid, lit, machined object. An event timeline's rows can become metal bars.
2. **The object becomes the interface.** On scroll it turns to face the reader and lands exactly on its place in the real app screen. This is the signature moment. A shape that only spins or floats fails.
3. **One idea per screen.** One short sentence, one object, nothing else competing. If a screen needs a second paragraph, it is two screens or a cut.
4. **Copy is short and flat.** Two to six words, full stops, a small turn: "Every error has a before." "One SDK. Your language." "A million events. Zero dollars." No adjectives doing the work of a fact.
5. **Colour is information.** Black, white, two greys, one blue for actions. One more colour only for the thing the product is about (red for the crash), and nowhere else.
6. **Calm, then one loud thing.** Restraint makes the object land. Whitespace with no object is an empty minimal page.

## Never

- Copy Apple's logo, icons, product images, slogans or page layouts one for one. Take the discipline, not the assets.
- Ship San Francisco as a web font. Its licence doesn't allow it. `-apple-system` uses it on Apple devices; Inter with optical sizes covers the rest.
- Bento grids of small cards, glass panels, gradient headlines: the copied-Apple look, and slop tells by now.

## Layout

- **Nothing touches the screen edge.** Coloured sections are rounded panels with a visible gap round them. Text sits further in. The full-width opening scene is the one exception, with rounded bottom corners.
- **Floating nav pill** (`nav.floating-pill`), inset from the top, dark at about 90% opacity: name, two links, one button. On a phone: name and button. Even on an Apple-look brief, not twice in a row: the combiner offers another nav if the last site had the pill.
- **The footer belongs to the page.** No panel or box around it: same background, the object standing on it, one small line of text. In `page-choices.md` terms this is a `bookend` footer on an `inset` frame; a second Apple-logic site should still pick its footer and voice afresh (a `live-demo` ending, a `mechanical` voice) so the two don't match.
- Change the ground between scenes (black, white, one grainy colour field, pale grey) so the page has rhythm.

```css
:root {
  --edge: clamp(12px, 1.7vw, 26px);
  --pad: clamp(26px, 7.4vw, 170px);
  --round: clamp(26px, 2.6vw, 40px);
  --ink: #1d1d1f;
  --grey: #6e6e73;
  --ash: #a1a1a6;
  --fog: #f5f5f7;
  --blue: #0071e3;
}
```

## Type

One family: `-apple-system, "SF Pro Display", "Inter", system-ui, sans-serif`, with `font-optical-sizing: auto`.

| Use | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Opening line | `clamp(50px, 7.5vw, 128px)` | 620 | 1.02 | -0.05em |
| Scene title | `clamp(42px, 6.1vw, 104px)` | 620 | 1.04 | -0.045em |
| Lead text | `clamp(19px, 1.5vw, 24px)` | 400 | 1.38 | -0.016em |
| Body | 17px | 400 | 1.47 | -0.016em |

Check the title at 320px; long ones need a smaller floor (36px). The Inter choice is deliberate here: don't add Geist or JetBrains Mono beside it (slop tell, rule 9).

## Skeleton

1. Opening line, one button, the plan's one fact, the object filling the lower half.
2. Pinned story: three or four captions while the object turns into the app screen. End on the working screen, held.
3. Three or four sentences on white that darken as they are reached.
4. One colour-field panel showing the result (for a monitoring tool, the alert dropping in).
5. Setup: a segmented control with the real code.
6. Price as a headline, two plain columns, no cards.
7. Closing: the object again, calm, answering the pointer, on the page itself.

## The object

- Model it in code (three.js rounded boxes or lathes). Read `3d-product.md` for the budget.
- **Light it like a product photo:** a custom environment with broad soft boxes, one large front light and a strong top edge. Check the pose that faces the reader: metal seen flat goes nearly black without the front light.
- **1 world unit = 1 CSS pixel at z = 0.** Measure the app rows with `getBoundingClientRect`, then the object lands on them at every size. Crossfade to the real DOM only once they line up.
- **Open on the best frame.** Show the payoff first, full size and in colour, then let scrolling rewind to the start of the story.
- **Fit the opening pose to the room under the text**, computed from its measured height, never a fixed offset. Fixed poses ran into the text on short laptops and 320px phones.
- Render only when the state changed; stop off screen.

## Motion

- Scrub the object, never the words. Captions switch with short timed tweens, so every scroll stop looks finished.
- Nav and sheets on `cubic-bezier(0.32, 0.72, 0, 1)`, reveals on `cubic-bezier(0.16, 1, 0.3, 1)`, buttons on a light spring (press .95).
- This look replaces the SaaS defaults of rolling link text and a reactive headline. The living layer is the press spring, the line reveals, the segmented control and the closing object under the pointer.

## Checks

- [ ] The object is a shape from the product's own data, and it lands on the real interface.
- [ ] Covering the logo, you can still tell what the product does from the first screen.
- [ ] Every screen has one sentence and one thing to look at.
- [ ] Only panels with a gap round them; the footer has no panel.
- [ ] Blue only on actions; the second colour only on its one meaning.
- [ ] Opening shot clear of the text at 1366x650, 820, 390 and 320x640.
- [ ] No WebGL, reduced motion and no JavaScript: the app screen shows as a normal section, and the closing scene leaves no empty gap.
- [ ] Frame rate measured in a real browser, also with the CPU slowed 4x.
