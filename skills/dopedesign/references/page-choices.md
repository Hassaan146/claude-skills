# Page choices: frame, footer and motion voice are picked per site

Left alone, every build drifts to the same footer (a giant wordmark revealed from under the page), the same line reveal, the same hover and the same framed page. None of these is a rule. They are options, and the site picks.

So every site picks **five things** from the menus below and writes them in the direction as one line:

```
Choices: frame = open · footer = bookend · voice = physical · hover = fill · headings = scrub-ink
```

The same options live as data in `../bank/entries/` (with genre fits, pairs and conflicts), and `node ../bank/combine.mjs pick --genre <genre>` combines them into a line that obeys the rule below against every site built so far. This file is the prose; when the two disagree, fix both in the same change (`combine.mjs validate` catches a genre Choices line that names an option the bank lacks).

## The variety rule (checkable)

1. **No defaults.** Nothing here is pre-picked. Choose from the brief, the genre file's suggestions and the signature moment. If you can't say why, pick again.
2. **Differ from the last site.** Before choosing, read the `Choices:` line of earlier sites (`../bank/history.jsonl`, any `DIRECTION.md` in the project, and earlier sites in this conversation); `combine.mjs` does this for you. The new site uses a **different footer and a different motion voice** from the last one built, and differs from every earlier site, rejected ones included, on **at least three of the five**.
3. **Differ inside the page.** The footer's motion is not a rerun of the hero's: a different trigger (scroll, pointer, time, drag, click) or a different ease family. The footer is the last beat, not an echo.
4. **Nav, palette and layout change every site.** They are picked with the five (section 6) and none of them repeats the previous site's. The floating island pill is rare, never the default and never twice in a row; `apple-grey` and `object-to-interface` only come up when the brief asks for an Apple look (`--apple`).
5. **Bordered is rare.** `framed` and `inset` are the two bordered frames. Use one only when the genre file suggests it **and** the direction gives a reason from this brand (objects laid on a table, a machined product). Otherwise the page runs edge to edge.

## 1. Frame: how the page sits in the viewport

| Option | What it is | When it fits |
|---|---|---|
| `open` | Edge to edge, one ground, sections separated by scale and space, not boxes. | The neutral choice for most sites: portfolio, editorial, studio, event. |
| `fields` | Edge to edge, but the ground colour changes per chapter (cuts or a scrubbed crossfade), no borders, no radius. | Story pages, colour per item, food, culture. |
| `paper` | One printed-feeling ground with a strict column grid, hairline rules and margins; a book or a newspaper, not a card stack. | Editorial, education, type foundries, long reads. |
| `grid` | A visible hairline grid (1px rules) structures the whole page; colour fills sit inside cells. | Fintech, data, dev tools, indexes. |
| `stack` | Full-width colour panels that stick and stack over each other as you scroll. No frame round them. | Events, brand, manifestos. |
| `framed` | The viewport is a frame (8-16px of black or white) and sections are rounded colour fields on it (no border, nothing boxed inside: rules 0a, 0b); the hero can inset on scroll. | Commerce, playful brands, launches with photos as objects. |
| `inset` | Calm grounds with coloured scenes as rounded panels and a visible gap round them (no border on the panels, nothing boxed inside). The nav is still its own pick. | Apple-look briefs (`apple-style.md`), hardware. |

## 2. Footer: how the page ends

The footer must pay off (general rule 5), but there are many ways to pay off. Each has its own motion signature, so picking a different footer also changes the motion.

| Option | What happens | Trigger and motion | Fits |
|---|---|---|---|
| `under-reveal` | The page lifts off a footer fixed behind it; a giant wordmark whose letters swell (`wdth`/`wght`) or lift near the pointer. | Scroll reveal, then pointer; `quickTo` 0.5s. | web3, SaaS, brand |
| `field` | A slow shader or gradient field in the brand colours fills the last screen; links sit on it. | Time (slow drift, 20-40s loop), half resolution, pauses off screen. | fintech, wellness, AI |
| `burst` | Real product widgets (cards, prices, messages) burst out from one point just above the footer, then settle into a pile. | Scroll-triggered once, `stagger: { from: "center" }`, `back.out(1.4)`. | fintech, apps, commerce |
| `overscroll` | Scrolling past the end keeps going and opens the product itself (the app screen scales up to fill the view). | Scrubbed overscroll, 1.5-2 screens, ends held on the live product. | AI product, SaaS |
| `live-demo` | The last screen is the product working once more, short and interactive: type a prompt, flip a toggle, drag a slider. | User input; responds in 120-300ms, no autoplay. | SaaS, tools, apps |
| `bookend` | The signature object returns and finishes its story: the ink drop dries, the day goes dark, the watch stops at the hour. | Scroll scrub tied to the hero's timeline, ending on a held frame. | any page with a strong signature |
| `drawn-scene` | A hand-drawn illustration draws itself in (path stroke), with one small looping character. | Scroll-triggered draw 1.5-2.5s, then a tiny idle loop (Lottie or CSS). | food, education, culture, kids |
| `big-ask` | The footer is one huge action: the email address, "Book a table", the date and a ticket button, at display size. The hover is the moment (letters roll, the line fills, the cursor becomes a label). | Pointer only; no scroll effect at all. | studio, portfolio, events |
| `toy-pile` | Draggable objects (letters of the name, product shapes, stickers) fall into the footer with gravity and can be thrown around. | Physics on enter (Matter.js or `Draggable` + inertia), sleeps when still. | playful brands, games, apps |
| `index` | A big-type index of every page or project; hovering a line shows a preview image that follows the cursor. | Pointer; preview follows with a 0.15 lerp, 300ms crossfade. | portfolio, studio, fashion, shops |
| `ticker` | One or two slow marquees of the brand line or live items at display size, reversing direction with scroll velocity. | Time + scroll velocity; never faster than 60px/s at rest. | events, fashion, music |
| `colophon` | Static and well built: a ruled colophon with the credits, typefaces, address and a small set of links, laid out like the back page of a book. Allowed when the page's motion budget is spent earlier. | None, or a hover underline only. | editorial, culture, `still` voice |

`colophon` is the one footer without a moving payoff; it counts as paying off only when the type and layout are as considered as the hero.

## 3. Motion voice: how everything on this site moves

The voice sets the eases, durations, staggers and overshoot for the whole site, so two sites with the same patterns still feel different. Pick one; the hover and heading choices should speak in it.

| Voice | Feel | Eases | Durations, stagger | Fits |
|---|---|---|---|---|
| `snap` | Quick, precise, confident; nothing lingers. | `(0.32,0.72,0,1)`, `power3.out` | 180-450ms; stagger 20-40ms | SaaS, dev tools, fintech |
| `measured` | Calm and exact: short opacity + 8-16px moves, no overshoot, nothing loops; motion only where it explains. | `(0.25,1,0.5,1)`, `power2.out` | 240-520ms; stagger 30-50ms; hover 150-200ms | SaaS, fintech, AI |
| `settle` | Native-app feel: critically damped springs, things slide into their real place (FLIP) and stop dead; zero bounce. | damped spring as `linear()`, or `expo.out` | 450-650ms; press scale .97 | SaaS, apps, fintech |
| `glide` | Long smooth arrivals, soft landing, Lenis feel. | `(0.16,1,0.3,1)` expo out | 800-1200ms; stagger 60-90ms | AI, launch, fashion |
| `liquid` | Slow, breathing, things morph rather than move. | `sine.inOut`, `(0.45,0,0.55,1)` | 1.2-2s; long loops; little stagger | wellness, beauty, drink |
| `mechanical` | Stepped and exact, like gears or a flip clock; holds then moves. | `steps(n)`, `power4.inOut`, hard stops | 300-600ms moves with 200-800ms holds | watches, hardware, data, type |
| `physical` | Weight, anticipation, overshoot and settle; things are dropped and thrown. | `back.out(1.2-1.7)`, springs, inertia | 600ms-1.8s by mass | games, toys, commerce, food |
| `kinetic-type` | Letters are the actors: axes sweep, words swap, lines shear. Images stay still. | `power2.inOut`, `expo.out` | 400-900ms; per char 12-25ms | type, brand, events, editorial covers |
| `hand-drawn` | Wobble, boil (2-3 frame jitter), strokes that write themselves; slightly imperfect on purpose. | `steps(3)` boil at 8-12fps, `power1.inOut` | 1-2.5s draws | food, education, kids, culture |
| `still` | Almost no motion: hovers and one moment only. Contrast, type and colour carry the page. | `power2.out` | 150-300ms | editorial, launch photography, luxury |

## 4. Hover: the living layer on links and buttons

Rule 2 asks that every control has its own small move. The text roll is one option, not the default.

| Option | What it does |
|---|---|
| `roll` | Label chars roll up to a duplicate line in a mask (12-18ms stagger, 400-500ms). |
| `fill` | The background fills from the side the cursor came in (`clip-path` circle or inset), 500-750ms. |
| `underline-draw` | A rule draws in from the left on enter and leaves to the right on exit. |
| `axis` | A variable font axis shifts (`wght` 400 → 700 or `wdth` 100 → 125), 250-400ms. |
| `scramble` | Letters cycle through glyphs and resolve, 300-500ms (not with `still`). |
| `swap` | The label swaps to a second word or an arrow slides through ("Shop" → "Shop →"). |
| `nudge` | The whole control springs 2-4px toward the pointer (magnetic) and presses on click. |
| `wash` | Colour or italic changes instantly on a small element; for `still` and editorial. |

Buttons also need a press state (scale 0.96 on a spring, or a colour drop) whatever the hover is.

## 5. Headings: how display type arrives

Rule 2 says headings never only fade in as a block. Pick one entry for the site.

| Option | What it does |
|---|---|
| `line-mask` | Lines rise from a mask (`yPercent 110 → 0`), 900-1100ms. |
| `char-tilt` | Chars rise with a slight rotate (6deg) and settle; playful. |
| `blur-focus` | Words come from blur(12px) and low opacity into focus; soft voices. |
| `axis-sweep` | The weight or width axis sweeps across the line as it enters. |
| `wipe` | A `clip-path` wipe in the reading direction, sometimes with a colour bar ahead of it. |
| `scrub-ink` | Words start pale and darken one by one as you scroll through them (tied to scroll, not time). |
| `scramble` | Chars resolve from random glyphs; short lines only. |
| `set` | No entry: headings are simply there, and the headline object or the signature moment does the work. Only with `still` or `paper`. |

## 6. Site picks: nav, palette, layout

Three more picks, written after the five on the same line (`· nav = side-rail · palette = sand-terracotta · layout = sticky-split`). They don't count toward "at most two of five", but each must differ from the previous site's. Full entries, with hex values and fits, in `../bank/entries/nav.json`, `palette.json` and `layout.json`.

- **Nav:** `top-bar` (plain bar on the ground, hides on scroll down), `corners` (no bar: mark and links in opposite corners), `side-rail` (section index on the left), `menu-sheet` (mark + Menu, full-height sheet), `in-hero` (links are part of the first screen, don't stick), `dock` (bottom toolbar), `glossy-bar` (glossy segmented bar with icons), `floating-pill` (rare).
- **Palette:** `paper-signal`, `bone-forest`, `graphite-lime`, `cobalt-field`, `sand-terracotta`, `ice-red`, `butter-black`, `oxblood-night`, `mint-charcoal`, `stone-violet`, `mono-data`, `night-amber`, `rose-steel`, and `apple-grey` (Apple-look briefs only). Light, dark and colour-ground sets; the combiner avoids a third site in a row on the same tone. A brand's own colours always win over the bank.
- **Layout** (SaaS, AI, fintech, apps and launches for now): `demo-stage`, `sticky-split`, `chapters`, `long-read`, `console-first`, `docs-index`, `before-after`, `use-case-switch`, `big-numbers`, `object-to-interface` (Apple-look briefs only). Other genres keep their genre file's skeleton until the slot has entries for them.

## Genre suggestions

Each genre file has a **Choices** line with the options that suit it best. It is a shortlist, not a must: anything from these menus can be used with a reason, and the variety rule above wins over the shortlist when the last site already used its first pick.
