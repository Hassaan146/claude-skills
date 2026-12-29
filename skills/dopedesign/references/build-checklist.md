# Build checklist

Run all of section A, then the type's own checklist (at the end of its file in `genres/`). Fix misses before reporting done.

## A. Universal

### Taste
- [ ] No bordered or shadowed padded box wraps text anywhere, and no grid of such cards (rule 0a). Check in the browser: no element with a visible border or shadow, radius and 12px+ padding around text, except a real product screen or form field.
- [ ] No text element is rotated, at rest or on hover (rule 0b): every computed `transform` on a label, tag, badge or word has 0° rotation.
- [ ] Desktop first screen has a line at 96px or more, or a full-bleed image or object, or symbols inside the headline (rule 17).
- [ ] The display line is big and its weight is a clear choice, light or heavy, not a safe medium; sentence case unless the direction names the exception (rule 18).
- [ ] Every section break has a scrubbed handover from `transitions.md` (three kinds at least), every section has an element move beyond its text, fast moves carry motion blur, and all of it runs on GSAP (rules 27-30).
- [ ] `final-qa.md` came back clean at 1440, 1280, 1024, 768 and 390, at rest and mid-handover (rule 31).
- [ ] The footer has an interaction: move the pointer over it and something answers (hover, cursor follow, drag, click toy), not just colour-changing links (rule 5).
- [ ] The page ends on its footer and never loops back to the start (rule 24); the first screen says what the site is with few words (rule 25); the palette differs from the last builds (rule 26).
- [ ] Page is 6+ screens of real content, about 150 to 600 words (rule 19), with at least one full-bleed photo or video of the real thing (rule 20).
- [ ] Symbols, glyphs or logos sit inside at least one display line, and the wordmark has its ® or ™, or the direction says why not (rule 23).
- [ ] Nav, palette and layout are picked from `bank/entries/` (or the brand's own colours) and none matches the previous build's; the nav is not a floating pill unless the direction says why (rule 21).
- [ ] No Apple copy unless the brief asked for it: Apple greys + #0071e3, floating pill, inset rounded panels and a machined object do not all appear together.
- [ ] fps measured on the heaviest scroll and the signature moment: 55-60 on a mid laptop, or the moment is cut (rule 11).
- [ ] The $500k bar (`expensive.md`): every part named on the direction's **Parts** line is built with its measured timing, nothing on the AI-slop motion list ships, and the motion matches the audience row.
- [ ] Motion checked: in the browser, read `document.getAnimations()` and the GSAP timelines; no move at a default 300ms ease, no reveal that is the same fade-up on every section, and the timings match the ones in the direction.
- [ ] The signature moment exists, comes from the brand's own object or story, and lands on something useful.
- [ ] Fewer than three items from the template skeleton (`anti-template.md`).
- [ ] Section rhythm varies: at least one full-bleed section, one tight section, one change of ground colour or scale.
- [ ] One accent colour (or a per-item colour rule), used for meaning, not sprinkled.
- [ ] Display type has character (big light grotesk, wide or variable sans using its axes, a sans with a quirk, pixel face, or the brand's own face); two families max plus one supporting voice.
- [ ] No slop serif anywhere, and no italic serif word inside a sans headline (rule 0c): check every computed `font-family` on headings, quotes, numbers and accents.
- [ ] No thin elegant serif unless the brand must read classy (luxury, heritage), and then only after a classy sans failed for a named reason (rule 0e). Plain or characterful faces come first.
- [ ] No soft glowing dots (rule 0d): search the CSS and scripts for `box-shadow: 0 0`, `text-shadow`, `drop-shadow`, `filter: blur` on dots, stars, orbs, bulbs or particles, soft `radial-gradient` fades, and canvas/WebGL glow sprites, additive blending or bloom. Every star or dot left is hard-edged.
- [ ] No coding-terminal font (JetBrains Mono, Fira Code, Geist Mono, SF Mono, Consolas, prompts, blinking carets) unless the genre is SaaS / dev tools, and there only for code, logs and keyboard hints. A designed mono with character is allowed (rule 14).
- [ ] No glow borders, neon outlines, purple-to-blue gradients, glass without a real background.
- [ ] Every screen has one distinctive move beyond whitespace (rule 7).
- [ ] The living layer is there (`motion-system.md`): every link and button has its hover move and a press state; every display heading has its entry; one element answers the pointer; the footer is a payoff, not a dead block.
- [ ] The `Choices:` line (`page-choices.md`) is in the direction and the build matches it: frame, footer, motion voice, hover, headings. Footer and voice differ from the last site in the repo; at least three of the five differ from every earlier one. The footer's motion is not a rerun of the hero's.
- [ ] Bordered (`framed` or `inset`) only if the direction gives a reason from this brand; otherwise the page runs edge to edge.
- [ ] The genre file's "Must" motion patterns are all built, each with a reduced-motion final state and a touch fallback.
- [ ] Passes every rule in `general.md` (Rules table); none of the slop tells (rule 9).
- [ ] One or two moves picked from the `general.md` menu (three at most), named in the direction with the reason.
- [ ] No invented metrics, logos, testimonials, press or awards. Demo copy is clearly fictional or labelled.

### Craft
- [ ] Body text 16-18px, line height 1.4-1.6, 45-75 characters a line.
- [ ] Headings use `text-wrap: balance`; paragraphs `text-wrap: pretty`.
- [ ] Display type uses `clamp()`; the longest word fits at 320px wide.
- [ ] Eases and durations come from the site's motion voice (`page-choices.md`) and the `motion-system.md` table (no `ease`, `ease-in-out` or `linear` on UI); hovers 120-200ms, text rolls 400-500ms, reveals 700-1100ms, big objects 1.2-1.8s.
- [ ] The hero motion passes the weight test in `motion-weight.md`: few bold objects, one focal point per beat, anticipation and settle, a held beat at the end, nothing wobbling forever.
- [ ] Images have fixed aspect ratios (`aspect-ratio` or width/height) so nothing jumps.

### Accessibility
- [ ] Text contrast at least 4.5:1 (3:1 for 24px+ or bold 19px+). Check every per-item colour pair.
- [ ] `prefers-reduced-motion: reduce` shows final states; nothing important depends on motion.
- [ ] Every control is a real `<a>` or `<button>`, reachable by keyboard, with a visible focus style.
- [ ] Animated or scrambled text keeps its real words in the DOM or in `aria-label`.
- [ ] `lang` on `<html>`, one `<h1>`, landmarks (`header`, `main`, `footer`), alt text on meaningful images, empty alt on decorative ones.
- [ ] Tap targets at least 44 by 44px on mobile.

### Performance and phone
- [ ] Looks right at 390px and 1440px; no horizontal scroll at 320px.
- [ ] Scroll handlers are passive and throttled with `requestAnimationFrame`; animate `transform`, `opacity`, `filter`, colours only.
- [ ] Fonts: at most 3 files above the fold, `display=swap`, preconnect.
- [ ] No WebGL unless the object is 3D; if used, pause when off-screen and cap device pixel ratio at 2.
- [ ] Works with JS off at least as a readable page (content in HTML, not injected).

### Frame rate (when the brief asks for smooth, or the page has a canvas or scrubbed stage)
- [ ] Measure it, don't assume it: record `requestAnimationFrame` gaps while scrolling the stage, idling on it, and using the controls. Report frames per second, the 95th-percentile frame time and the number of frames over 20ms.
- [ ] Measure again with the CPU slowed 4x (Chrome DevTools, or CDP `Emulation.setCPUThrottlingRate`) at phone size.
- [ ] Prefer a few transformed DOM elements over a canvas when the moment has under about ten objects; it is cheaper and crisper.
- [ ] Canvas: cap the backing store at 2x (1.5x on big screens), run the draw loop only while the stage is on screen (IntersectionObserver), batch lines into one path, and lower the resolution to 1x automatically if frames keep running over 20ms. Rasterising a big high-DPI canvas costs far more than the JavaScript that draws it.
- [ ] Overlays over a scrubbed stage animate only `opacity` and `transform` (use `translate3d`), with `will-change` on the few that move every frame; `contain: strict` on the pinned frame.
- [ ] No `backdrop-filter`, `filter: blur()` or SVG displacement filters animated per frame on large areas.
- [ ] `<title>`, meta description, `theme-color`, social image tag if there is one.

### 3D (when the page has a WebGL object)
- [ ] The 3D does one story job; a turntable spin alone fails.
- [ ] Model source and licence written in DIRECTION.md (code-modelled, client CAD, or CC0/CC-BY with credit).
- [ ] Poster image paints first and matches the first rendered frame; three.js loads after idle.
- [ ] Renders on demand and stops off screen; draw calls and triangles counted and reported.
- [ ] Frame rate measured in a real browser with a GPU, not only headless.
- [ ] Reduced motion / no WebGL / phone fallbacks checked with screenshots.

## B. Report
- [ ] Say the type, goal and signature moment in one line each.
- [ ] Name the template moves you refused.
