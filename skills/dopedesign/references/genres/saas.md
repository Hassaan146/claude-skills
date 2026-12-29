# SaaS and B2B software

**Stance: built by a developer with Apple-level craft, not built to look like Apple.** SaaS sites that all copy Apple end up looking the same. So take the craft (below) on every SaaS site, and take the look from this site's own picks: a nav, a palette and a layout from `../../bank/` that differ from the last site. `../apple-style.md` (machined object, Apple greys and blue, inset panels, floating pill) is **opt-in**: use it only when the brief asks for an Apple look, and pass `--apple` to the combiner.

### The craft bar (every SaaS site, whatever it looks like)
- Every control has hover, press, focus and disabled states; focus rings are designed, not removed.
- Optical alignment and type set by hand at display sizes (tracking, line breaks, no orphans in the headline).
- Real product UI, sharp at 2x, with real or clearly labelled sample data; nothing blurred to hide that it's fake.
- Motion is measured and consistent (one voice, one set of eases), interruptible, and off under reduced motion.
- 60 fps, no layout shift, fast first paint; phone layout designed, not squeezed.
- Copy is short and concrete: what it does, for whom, in one sentence.

### What makes two SaaS sites different (all three change every time)
1. **Structure** (`layout` slot): centred demo stage, sticky split, colour chapters, launch essay, console first, docs-like index, before/after, use-case switcher, proof in the product's numbers. Not the same skeleton with new copy.
2. **Nav** (`nav` slot): plain top bar, corner labels, side rail, menu sheet, nav inside the hero, bottom dock, glossy bar. The floating island pill is one rare option: never the default, never twice in a row (rule 21).
3. **Palette** (`palette` slot): a named set with real hex values, not "dark navy plus one accent" or "white plus blue" by reflex. Paper + near-black + signal orange is the reflex to avoid.

## This genre's taste
1. **The product is the proof, and it is being used.** A real UI (or a faithful HTML rebuild) doing its job. How it is shown changes per site: a scripted cursor driving it, a short real capture, a console the visitor types into, a sticky screen whose state follows the text, or one figure from the product at display size. Not a video of a dashboard, and not the scripted cursor every time.
2. **Hero type can answer the pointer, quietly.** A small weight or colour shift near the cursor is allowed; it is an option, not a must, and never a blur on the copy.
3. **Hover from the site's own pick.** Roll, underline-draw, swap, fill, axis or nudge, as the Choices line says. Short (150-400 ms) and in the site's voice.
4. **One palette, one accent.** Whatever palette the bank gave this site, one accent carries actions and meaning (orange, red or amber are examples, not the rule). Big calm headline, second sentence in the muted tone.
5. **Features as scenes,** each a full-width moment of the product at a different scale, not three equal cards.

## Motion: professional and restrained
SaaS is a calm genre (`calm_genres` in `../../bank/slots.json`): the combiner never offers loud entries for it (physical or kinetic-type voices, scramble hovers and headings, char-tilt, screen-bend, edge-warp, rainbow type, toy-pile and burst footers) unless the brief asks for loud and you pass `--wild`.
- **Voice** from the bank, different from the last site: `measured` (short opacity + 8-16px moves, no overshoot), `settle` (critically damped springs, things slide into their real place, zero bounce), `snap`, `mechanical`, `glide` or `still`.
- **Motion explains.** Every move shows a state change, a cause and effect, or where to look next. Nothing loops in the corner of the eye; nothing moves only to decorate.
- **Budget:** one signature moment, one heading entry, one hover, the press state. Durations 150-600 ms outside the scrubbed moment; overshoot only on the press spring; distances under 24 px.
- **No:** bouncing icons, parallax on text, cursor trails, magnetic everything, staggered fade-ups on every section, auto-playing marquees of logos.

**Patterns** (from `../motion-system.md`): pick one way to show the product working (4 scripted cursor demo, 8 one UI set morphing across a pinned stage, a sticky screen that changes state, a typed console), plus at most one of 5 live notification corner, 10 number flip on the price, 3 a quiet reactive headline. **Skip:** intro loaders, and 3D unless the brief asks for the Apple look (`../apple-style.md`).

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame open, grid, paper, fields, stack, inset · footer live-demo, overscroll, bookend, under-reveal · voice measured, settle, snap, mechanical, glide, still · hover roll, fill, nudge, underline-draw, swap, axis · headings line-mask, scrub-ink, wipe, axis-sweep.

**Site picks:** `node ../../bank/combine.mjs pick --genre saas` also gives a `nav`, a `palette` and a `layout`, never the previous site's. Write all eight on the Choices line.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): big text, low load; live notification corner.

## Type
Geist, Inter (510-590 at 72 px, -2% tracking), Instrument Sans, Saans; or pair a clean sans with one loud condensed display (FK Screamer) and a handwritten accent (Caveat) for a single note. Inter with STIX Two at text size gives a bookish voice.

SaaS is the only genre where the coding-terminal font is allowed (rule 14 in `../general.md`): code, logs, CLI lines and keyboard hints only, never headlines, nav or prices. Pick one (Geist Mono, JetBrains Mono, IBM Plex Mono) and never stack Inter + JetBrains Mono + Geist (rule 9).

## Skeletons: one per layout pick, never the same twice in a row
There is no default skeleton. The `layout` pick sets it:
- `demo-stage`: centred headline + one CTA, a large stage with the product working, two or three scenes at different scales, one price, the footer.
- `sticky-split`: the product screen pinned on one side from the first screen; short paragraphs on the other side change its state; price and footer full width.
- `chapters`: four or five numbered chapters, each a full-height ground in the palette with one job of the product.
- `long-read`: an opening paragraph instead of a slogan, wide product figures with captions, real quotes, price at the end.
- `console-first`: a working terminal or editor as the hero; the page continues as its output.
- `docs-index`: a section index on the left, dense well-set content on the right with real code and tables.
- `before-after`: each scene splits the old way from the new with a scrubbed or draggable divider, or a toggle.
- `use-case-switch`: a short hero, then one big segmented control that swaps the whole product stage.
- `big-numbers`: each section led by one real figure from the product at display size, the UI under it.
- `object-to-interface`: `../apple-style.md`, only with `--apple`.
Every skeleton still ends on a footer from the Choices line and keeps rule 19 (6+ screens).

## Avoid
Hero + stat strip + three numbered cards + glass (the rejected template), purple-to-blue gradients, radial hero glow, icon bentos, fake dashboards with invented numbers, logo walls of made-up customers, shadcn defaults left as they are. Also the Apple copy by default: Apple greys + blue, a floating pill, inset rounded panels and a machined object, all together, when nobody asked for Apple. And palette reflexes: dark navy with one neon accent, or white with a blue button, as a starting point.

## Also
- the nav comes from the bank's `nav` slot and changes every site; the floating pill is rare (rule 21); never a gallery hero (rule 9).

## Checks
- [ ] Only if the brief asked for an Apple look: run the checks in `../apple-style.md` too. Otherwise the page has none of: Apple greys + #0071e3, a floating pill nav, inset rounded panels with a machined object.
- [ ] The Choices line has nav, palette and layout, and none of the three matches the previous site's (`combine.mjs check`).
- [ ] The product is visible and working within one scroll, shown the way this site's layout says.
- [ ] Motion is calm: one voice, nothing loops, no overshoot except the press, nothing loud from the bank.
- [ ] One price block readable in five seconds; CTA verb matches the product.
