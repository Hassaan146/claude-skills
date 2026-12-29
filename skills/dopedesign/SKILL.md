---
name: dopedesign
description: Design and build a website that looks art-directed instead of generated, tuned to the kind of site it is (portfolio, product or SaaS launch, shop or food brand, fintech, AI product, editorial, event, studio, wellness, mobile app, nonprofit). Use for any new site, landing page or redesign where the look matters, or when asked to make something "dope", distinctive or not templated.
---

# dopedesign

Builds sites people remember: art-directed, moving with intent, and never the generated-looking template. Every rule here is a strong default, not a law. Anything the user says in the brief wins.

The one-line version: **a composed page with one memorable moving moment that tells this brand's own story, a living layer of small motion everywhere you touch, on a skeleton that is not the template.**

## Stance: work as a senior design lead

Make every decision as a senior design lead who has shipped several award-winning sites would. That is the default, not an extra:

- **Concept before pixels.** One idea the whole page serves, said in a sentence. If you can't say it, you're not ready to lay out.
- **Art direction before components.** Decide the image, the type, the colour and the one moment first; components follow.
- **Composition and rhythm.** Design the final frame on a grid, then the sequence: scale changes, density changes, quiet sections that make loud ones land.
- **Restraint.** One focal point per screen, one accent, one signature moment. Cut the second good idea.
- **Craft in the details.** Optical alignment, tracking at display sizes, real copy, states for every control, easing that matches each object's weight.
- **The $500k bar.** The site must look like it cost half a million dollars, even when it is simple: one idea pushed to the edge, continuity instead of cuts, one measured motion voice, designed edges, real things on screen, 60fps. Motion is matched to the audience, not the genre (`references/expensive.md`). No AI-slop motion: no fade-up on everything, no hover-scale on every card, no blobs.
- **Ruthless self-critique.** Before you show anything, look at it as a jury would (step 6) and cut whatever is generic, decorative or looks generated.

Every step below is done in that voice.

## Workflow

Do the steps in order. Do not write code before step 4 is written down.

### 1. Work out the site type and goal

Read the brief and decide two things:

- **Type.** Pick one from the table below. If it straddles two (a shop that is also a story), pick the one that decides the page skeleton and borrow from the other.
- **Goal.** The one action or feeling the page exists for: buy, sign up, book, read to the end, hire me, remember us, donate, attend.

If either is unclear, ask **at most three sharp questions** in one message, then stop and wait. Good questions:

1. "What is it, and who is it for?" (only if the brief doesn't say)
2. "What's the one thing a visitor should do or feel before they leave?"
3. "What physical thing, moment or verb is this brand about?" (a drop of oil, a day passing, a book, a shoe). This feeds the signature motion, so it is the most useful question.
4. Ask for real assets (photos, product shots, logo, copy) only if they change the design. Otherwise use clearly labelled placeholders.

If the user says "just build it", pick the most likely reading, state it in one line, and go.

Then route to the genre's own taste file. Every genre has its own taste; don't apply one genre's moves to another.

| Genre | Read |
|---|---|
| SaaS, B2B software, dev tools | `references/genres/saas.md` (Apple-level craft, a look of its own each time). `references/apple-style.md` only when the brief asks for an Apple look |
| AI product | `references/genres/ai-product.md` |
| Hardware or physical product launch | `references/genres/product-launch.md` (+ `3d-product.md`) |
| Shop, D2C goods, pets, home | `references/genres/ecommerce-d2c.md` |
| Food, drink, restaurants | `references/genres/food-drink.md` |
| Fashion, apparel, beauty | `references/genres/fashion-beauty.md` |
| Portfolio (one person) | `references/genres/portfolio.md` |
| Agency or studio | `references/genres/agency-studio.md` |
| Editorial, publisher, long read | `references/genres/editorial.md` |
| Event, conference, festival, party | `references/genres/event.md` |
| Fintech, banking, VC | `references/genres/fintech.md` |
| Web3, crypto, protocol | `references/genres/web3-crypto.md` |
| Health, wellness | `references/genres/wellness.md` |
| Mobile app marketing | `references/genres/mobile-app.md` |
| Education, culture, nonprofit, explainer | `references/genres/education-culture.md` |
| Games, toys, entertainment | `references/genres/game-entertainment.md` |
| Brand identity site | `references/genres/brand-identity.md` |
| Anything else | the nearest genre plus `general.md`; say which you borrowed from |

### 2. Load the taste

Always read `references/general.md` (the rules every site must pass, the menu of moves to pick from, timing), `references/motion-system.md` (the default stack and the pattern library) and `references/page-choices.md` (the frame, footer, motion voice, hover and heading menus every site picks from). Then read the genre file; where it is more specific, it wins over `general.md`.

### 2b. Study the genre before designing

Look at three to five of the best live sites in this genre, in a browser if you have one. The user's own references come first. Write `design/study/STUDY.md` as the design lead:

- per site, the one or two moves worth learning from, as **mechanism plus timing** ("names swap the background video, 600ms crossfade, Lenis lerp 0.1"), and what not to take;
- the bank entries they map to (`bank/entries/*`), so the combiner and the direction speak the same names;
- **one new idea** that combines two of the moves for this brand. Never a copy of one site.

Carry the eases, durations and staggers into the direction's motion kit (step 4, line 8). If you can't browse or the user says to skip it, take the moves from the genre file and the bank instead.

### 3. Find the signature moment

Read `references/signature-motion.md`. Name **one** moving moment that comes from the brand's own story, as a sentence with a subject and a verb ("an ink drop falls from the nib and blooms into the page colour"). Ambient effects (floating blobs, generic fade-ups, particles) do not count. Pick how it is driven (scroll scrub, load, click, hover) and what it does on a phone and with reduced motion.

### 4. Write the direction (short, before code)

Write these lines in your reply or a `DIRECTION.md`, twelve to eighteen lines total:

1. **Type and goal**, one line each.
2. **Thesis:** the page as one image or metaphor from the subject (an editor's contact sheet, a specimen book, a day passing).
3. **Signature moment:** the sentence from step 3, plus trigger, duration and fallback.
4. **Skeleton:** the section list, top to bottom, with each section's scale (full-bleed, one line, grid of N, pinned). Check it against `references/anti-template.md` before moving on.
5. **Type:** display face, text face, optional supporting voice (small caps or tracked labels in the text face, a pixel face, a designed mono; the coding-terminal look only in SaaS, rule 14), with sizes and tracking.
6. **Colour:** the `palette` pick from the bank (its ground, ink, muted and accent hex values), or the brand's own colours; where the accent may go, and where texture goes. Not the previous site's palette.
7. **The headline object:** the small live thing inside the headline, or "none" and why.
8. **Motion kit:** the signature moment plus the living layer: which numbered patterns from `motion-system.md` the genre file asks for (reactive headline, cursor demo, one set in many formations...), with eases from the chosen motion voice.
9. **Moves:** the one or two moves picked from the `general.md` menu (the genre file names defaults), and why.
10. **Choices:** one line, `frame = … · footer = … · voice = … · hover = … · headings = … · nav = … · palette = … · layout = …`, combined from the design-type bank (`bank/`): run `node bank/combine.mjs pick --genre <genre> --root <project folder>` (from this skill's folder) and choose one of the three combinations it prints, or write your own and test it with `combine.mjs check`. The footer and the motion voice must differ from the last site built, nav, palette and layout must differ from the previous site, and the first five may share at most two with every earlier one (the script reads `bank/history.jsonl` and every `DIRECTION.md`). Bordered frames (`framed`, `inset`) need a reason from this brand. How the bank works: `bank/README.md`; the options in prose: `page-choices.md`.
11. **Handovers:** one per section break, from `references/transitions.md` (`hero→work = pull-in · work→about = zoom-through · …`), at least three kinds, never the same twice in a row; plus the element move of each section and where motion blur goes.
12. **Parts:** one line naming the pick for each remaining part of the page (nav, palette and layout are already on the Choices line) from the bank: `hero = … · scroll = … · cursor = … · loader = … · transition = … · colour = … · imagery = …` (the combiner suggests them under "try"; `bank/README.md` lists every slot). At least one must be the new idea from `STUDY.md`.
13. **Audience:** the row of the audience table in `references/expensive.md` this site plays to, and the tempo it sets.
14. **What I'm refusing:** two or three template moves this type usually falls into, and the AI-slop motion tells from `expensive.md` most likely to creep in.

### 5. Build

- **Default stack: Astro + GSAP (ScrollTrigger, SplitText, CustomEase, Flip) + Lenis on GSAP's ticker + View Transitions** for page changes, Lottie for drawn loops, a half-resolution shader for one surface at most. Deviate when the project already has a framework (use it), when it is app UI, or when the user asks. Setup, eases and the pattern library: `references/motion-system.md`; how to make it feel weighted: `references/motion-weight.md`.
- **Two motion layers, both required.** The signature moment, and the living layer: every link and button has its hover move, every heading its entry, one thing answers the pointer, the footer pays off. A great hero on a dead body is not enough. **The form of the layer is chosen per site** (`page-choices.md`): never the same footer, eases and border on every build.
- Fonts from Google Fonts or Fontshare unless the brand supplies its own. Pick faces with axes (weight, width, optical size) when motion will use them.
- Real content beats lorem. Never invent metrics, customer logos, testimonials, press quotes or awards; use labelled placeholders (`[client name]`) or clearly fictional demo copy.
- **GSAP is required** for all motion and animation (`references/transitions.md`, rule 29). Build the signature moment first, then the **section handovers** (rule 27): the page is one continuous move, not slides. Every section gets an element move beyond its text (rule 28), and fast moves carry motion blur (rule 30).
- Build the signature moment first, then the rest of the page around it. If the moment does not land, the rest won't save it.
- **Make motion weighted, not generated** (`references/motion-weight.md`): a few bold, solid objects instead of many thin ones; one focal point per beat; anticipation, impact and settle; scrub with inertia; end on a held beat. No WebGL unless the object is literally 3D and the page works without it; for physical products that need it, follow `references/3d-product.md`.

### 6. Critique like a jury, then ship

1. Screenshot the page at 390px and 1440px, including several frames of the signature moment (a browser you can script, or ask the user).
2. Critique it as the design lead: What is the one idea, and does the first screen say it? Where does the eye land on each screen? What would a jury call generic, templated or generated? What would you cut? Then ask the ten critique questions in `references/expensive.md` (would it pass for a $500k site; one ease family; continuity; designed edges; motion fits the audience; which AI tell is on the page). Then watch your own build scroll from top to bottom: if everything simply appears, or arrives on one delay, the motion is not there yet. Write three to five findings, most important first.
3. Fix them, cutting before adding. Repeat once if the first screen still doesn't land.
4. Run `references/build-checklist.md` end to end: the universal checks, then the type's own checklist, and look for the tell of every entry in `bank/entries/banned.json` (tilted sticker tags, border-padded cards, the template skeleton...). Fix every miss before you call it done. Then report: type, goal, the signature moment, what you refused.
5. **Final fix pass (mandatory):** run `references/final-qa.md` on the finished site: five widths, at rest and mid-handover, the overlap and alignment script, screenshots. Fix every overlap, collision, clipped line and misalignment at its cause, then run it again. The site is not done until it comes back clean.
6. Log the build in the bank so the next site moves away from it: `node bank/combine.mjs record --site "<name>" --genre <genre> --choices "<the line>" --signature <shape>`, adding `--verdict kept` or `--verdict rejected` once the user has said.

## Never ship these (memorise them)

- **Bordered, padded cards.** Never box content in cards with a border or shadow and inner padding, one or in a grid, in any section. Content sits on the page (rule 0a in `general.md`).
- **Tilted text tags.** Never paste a slightly rotated label, sticker, stamp or badge over other elements. Text stays level (rule 0b).
- **The slop serif.** Never a high-contrast editorial display serif (Instrument Serif, Playfair, DM Serif Display, PP Editorial New and look-alikes), and never one italic serif word dropped into a sans headline (rule 0c).
- **Soft glowing dots.** No halos, soft radial orbs, blurred particle fields or glow box-shadows. Stars and dots are crisp and hard-edged, or not there (rule 0d).
- **Classy type first.** A thin elegant serif is the last type pick. Default to plain or characterful faces; go classy only when the brand itself must read classy (rule 0e).
- **The template skeleton**: hero, stat strip, three equal feature cards, glass panels, logo wall, sticky price bar. Good fonts and photos don't save it.
- **Minimal with no move**: beige on white, micro type, an empty page, one mono line.
- **Washed-out contrast**: grey on grey, orange on pale grey.
- **Tech showcases**: a standalone WebGL scene, a game menu, a neon wireframe logo after a long black wait.
- **Wellness and stock cliché**: drone nature video, thin centred serif caps, ghost buttons.
- **Sameness across sites**: the same footer, the same motion rhythm and a bordered frame on every build.
- **Distorted reading text**, and **oversized type with nothing else**.

Always aim for: big display type in sentence case, light or heavy; pages that end (no loops); low cognitive load; a different palette each time; 6+ screens of depth; real moving pictures; a varied nav; symbols set inside the text (rules 17-25 in `general.md`).

## References

- `references/transitions.md`: section handovers, element motion, motion blur and the GSAP standard.
- `references/final-qa.md`: the mandatory last pass that finds and fixes overlaps and misalignments.
- `references/expensive.md`: the $500k bar, the AI-slop motion tells, the audience-to-motion table and the critique questions.

- `references/general.md`: the checkable rules for every site, a menu of moves that genres pick from, timing.
- `references/motion-system.md`: the default stack, real eases, and 14 motion patterns with recipes.
- `bank/`: the design-type bank. Every design type (heroes, navs, frames, footers, voices, hovers, headings, transitions, signature shapes, motion patterns, moves, type routes, bans) as JSON with genre fits, pairs and conflicts; `combine.mjs` picks a fresh combination per site and logs what was built.
- `references/page-choices.md`: the per-site menus (7 frames, 12 footers, 10 motion voices, 8 hovers, 8 heading entries, plus nav, palette and layout picks) and the variety rule that stops every site ending the same way.
- `references/signature-motion.md`: how to find the moment, plus recipes.
- `references/3d-product.md`: 3D product sites: when 3D earns its place, legal models, art direction, render budget, poster and phone fallbacks.
- `references/apple-style.md`: opt-in, only when the brief asks for an Apple look (`combine.mjs --apple`): one machined object from the product's data that becomes the interface, one idea per screen, inset panels, footer on the page itself.
- `references/motion-weight.md`: GSAP + Lenis + Astro defaults, and how to make motion feel weighted and art-directed instead of generated.
- `references/anti-template.md`: the template skeleton and the removal test.
- `references/build-checklist.md`: universal and per-type checks.
- `references/genres/*.md`: one file per genre (taste, motion kit, type, skeleton, avoid, checks).
