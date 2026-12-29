# General taste: rules for every site

## Rules (every site; each is a must or a never you can check)

A rule here holds for every genre. If it only suits some sites, it is a move (next section), and the genre file picks it. Ranked: where two pull apart, the higher wins. The brief can override any of them; say which one in a line. Rules 0a to 0e are hard bans: they beat every genre file, move and recipe, and only an explicit request in the brief lifts them.

| # | Rule | Check |
|---|---|---|
| 0a | **No boxed content.** Content sits on the page, not in bordered, padded cards. | No element with a visible border (or shadow) and inner padding wraps text, and no grid of such boxes, anywhere: features, prices, quotes, team, FAQ, footer. Separate things with scale, space, a hairline rule, a change of ground colour or an image. A box is allowed only when it is the real object (a product screen, a form field, a ticket that is the product). |
| 0b | **No tilted text tags.** | No label, badge, sticker, stamp or word set at a slight angle and pasted over other elements (the "PASS" sticker look), and no tag that rotates into a tilt on hover. Text stays level. Rotation is only for a whole real object moving (a card being thrown, a record spinning), never as a decoration on a label. |
| 0c | **No slop serif.** | No high-contrast "editorial" display serif anywhere: Instrument Serif (roman or italic), Playfair Display, DM Serif Display, PP Editorial New, Gloock, Fraunces at display size, and anything that looks like them (fat stems against hairlines, ball terminals, a fashion-magazine italic). Above all never the move of setting one italic serif word inside a sans headline ("I *one-shotted* this"). Display type is a sans (grotesk, humanist, rounded, wide or condensed), a pixel or dot-matrix face, or the brand's own custom face. A serif may appear only as a brand's existing wordmark, as plain reading text in long articles (a low-contrast text serif at body size), or under rule 0e. |
| 0d | **No soft glowing dots.** | No blurry, glowing or bokeh dots, stars or particles in any design or code: no halo around a dot or star, no soft radial orb, no blurred particle field, no glow sprite with soft falloff, no twinkle that blooms. In code that means no `box-shadow` or `text-shadow` glow (`0 0 12px` in a light colour) on a dot, star, bulb or moon; no `filter: blur()` or `drop-shadow` on dots, orbs or particles; no `radial-gradient` that fades a dot or blob out softly (stops must be hard: `#fff 50%, transparent 51%`); no canvas or WebGL points with a soft texture, additive glow or bloom pass; no blurred glowing copy of text behind text. If the brand truly needs stars or dots (a sky for an observatory, a map's pins), they are crisp: hard-edged circles or single pixels, sized by magnitude, flat colour, no halo. Show light with contrast and colour, never with blur. |
| 0e | **Classy type comes last.** | A thin, elegant high-contrast serif (Cormorant, Bodoni Moda, Libre Caslon Display, a light Didone or Garalde with italic old-style numerals: the "Tonight, over you" look) is the worst type route. Never the default and never for a brand that does not need to feel classy. Lead with plain or characterful faces: a grotesk at size, a wide or condensed sans using its axes, a sans with a quirk (ink traps, soft corners, chunky weight), a pixel face. Only when the brand itself must read classy (luxury, jewellery, fine dining, heritage, a couture house) may a classy route be used, and even then it is the last one tried, after a classy sans (a light wide grotesk, tight tracking) failed for a reason you can name. Never with rule 0c's italic-word move. |
| 1 | **One signature moment from the brand's own story.** | You can name it as a sentence with a subject and a verb from this brand ("an ink drop falls and blooms into the page colour"). Ambient blobs, particles or generic fade-ups don't count. |
| 2 | **A living layer everywhere.** Every link and button has its own small move and every display heading has an entry, picked from the hover and heading menus in `page-choices.md` (the text roll and the line mask are two options, not the default). | Hover each control and reload each heading: nothing only fades. |
| 3 | **Show the thing working.** A product is shown in use (cursor demo, demo video, the app opening); a portfolio or shop shows the work or goods on the first screen. | Within one scroll you see it being used or the real work, not a still render with a caption. |
| 4 | **One element answers the pointer,** quiet at rest. | Move the mouse over the hero or footer: something responds in a way you'd show a friend. Phones get a tap or scroll version. |
| 5 | **The footer pays off,** in a way picked for this site. | The last screen is one of the footer options in `page-choices.md` (bookend, live demo, burst, drawn scene, big ask, index...), not only links, and not the same footer as the last site built. **It always has an interaction**: something in it answers the pointer (a hover that reshapes the wordmark, links that roll or swap, an element that follows the cursor, a drag, a click toy, an over-scroll payoff). A footer that does nothing when you move over it fails. |
| 6 | **Never the template skeleton.** | Two or fewer of: hero + stat strip, three equal cards, glass panels, logo wall, sticky price bar (`anti-template.md`). |
| 7 | **Never a screen with no move.** | Every screen has one distinctive thing beyond whitespace. |
| 8 | **One accent, or one colour per item; contrast that works.** | Name the accent or the per-item rule; text passes 4.5:1; no grey on grey. |
| 9 | **Never the slop tells.** | None of: Inter + JetBrains Mono + Geist together; teal and gold on dark; dark glass cards with purple-blue glow; shadcn defaults; floating gradient blobs; an emoji per feature; the same fade-up on every section; a hero started from a component gallery (21st.dev aurora, gradient-blur or scroll-expansion heroes). Plain shadcn data UI (charts, tables, sidebar) is fine inside a real product screen. If a stranger could guess the prompt, redo it. |
| 10 | **3D only as a lit object from the story,** inside a composed page. | No standalone scene, game menu or neon wireframe; the page works without WebGL. |
| 11 | **Half-made motion is worse than none; measure it.** | Record fps on the heaviest scroll and the signature moment before shipping (Chrome performance panel or a rAF counter): it holds 55-60 on a mid laptop, or the moment is cut and the page is made static and well built instead (`motion-weight.md`). Smooth scroll (Lenis) on long pages. |
| 12 | **Reading text stays plain.** | No texture, distortion, blur or animation on body copy while it is read. |
| 13 | **Intros under 1.6s that land on the hero, or none.** | No blank wait; skippable; once per session. When there is one, it is a designed moment from the `loader` slot in `bank/` (logo morph, headline word cycle, letter drop), not a spinner or counter alone. |
| 14 | **Display type has character; no coding-terminal font outside SaaS.** | The display face is a choice you can defend (see moves). Monospace is not banned: a designed mono or typewriter face with character is fine for labels, figures or a display line. What is banned outside SaaS, B2B software and dev tools is the **code-editor look**: JetBrains Mono, Fira Code, Geist Mono, SF Mono, Menlo or Consolas, terminal prompts (`>`, `$`), blinking carets and green-on-black lines. In SaaS those are for code, logs and keyboard hints only. |
| 15 | **Nothing invented.** | No made-up metrics, logos, testimonials, press or awards; demo content is labelled. |
| 16 | **Frame, footer and motion voice are choices, made per site.** | The direction has a `Choices:` line (frame, footer, voice, hover, headings) from `page-choices.md`, with a different footer and voice from the last site; the page is bordered (`framed`, `inset`) only with a reason from this brand. |
| 17 | **Go big with the display type.** | At least one line at 96px or more on the desktop first screen, unless a full-bleed image or object carries the screen, or symbols and logos set inside the headline do (rule 23). |
| 18 | **Big type, light or heavy; sentence case.** | The display line is big (rule 17) and its weight is a choice for this brand: a light or regular hairline or a heavy, tight grotesk (KH Teka at 288px, for example) both work. Avoid the safe middle (a medium 500-600 at 48px). All caps only as a deliberate brand choice named in the direction. |
| 19 | **Give the page depth.** | 6 or more screens of real content and about 150 to 600 words; never a one-screen splash or a page of tiny type. |
| 20 | **Real moving pictures.** | At least one full-bleed photo or video of the real thing, video preferred; or one illustrated thing that moves the whole way down (a drawn character walking through the page). |
| 21 | **Vary the nav, the palette and the structure.** | Nav, palette and layout are picked per site from the `nav`, `palette` and `layout` slots in `bank/` (plain top bar, corner labels, side rail, menu sheet, nav in the hero, dock, glossy bar, floating pill; fourteen named palettes; ten SaaS structures), and none of the three repeats the previous site's. A floating island pill is rare: never the default, never twice in a row. No palette by reflex (dark navy + one neon accent, white + blue button). |
| 22 | **Pills are fine; ground colour is free.** | Pill buttons, tags and nav are allowed. Dark or light ground is the brand's call: contrast (rule 8) is what matters. |
| 23 | **Put symbols in the text.** High-probability default. | Most sites set small shapes, glyphs, app icons or client logos inside display words or sentences (a shape in a letter, an icon chip between words), and give the wordmark its ® or ™. Leave it out only with a reason in the direction. Never tilted (rule 0b). |
| 24 | **The page ends.** | No looping pages: the page never wraps back to its start, repeats its sections endlessly or scrolls forever. It ends on the footer (rule 5); an over-scroll may hand you into the product, never back to the top. Marquees and drag fields inside a section are fine. |
| 25 | **Simple, low cognitive load.** | One idea per screen, a few words in big type, one thing moving at a time. A visitor can say what the site is after the first screen. Simple is not empty: rule 7 still holds. |
| 26 | **A different palette each time.** | The palette is picked for this brand and differs from the last builds in `bank/history.jsonl` (not the same cream + black + one orange again). Name it in the direction's colour line with the reason. |
| 27 | **Sections hand over; the page is not slides.** | Every section break has a named, scroll-scrubbed handover (pull to centre with depth, zoom into a character, fractional flip, shared element, formations...) from `transitions.md`; at least three kinds per page, never the same twice in a row. A section that ends and the next fades up fails. |
| 28 | **Elements move, not only text.** | Each section has at least one element move beyond its heading (image, object, shape, icon, number, nav) with depth, anticipation and settle. Text reveals alone fail. |
| 29 | **GSAP drives the motion.** | All choreographed motion and animation uses GSAP (ScrollTrigger, Flip, SplitText, CustomEase...) with Lenis on its ticker, timelines with overlap, studio eases and durations (`transitions.md` section 5). No AOS, Framer Motion or hand-rolled rAF choreography; CSS only for hover micro-states. |
| 30 | **Motion blur on fast moves.** | Objects moving fast blur along their path and sharpen at rest (velocity-driven SVG blur, ghost smear for the hero). Never on body text; off for reduced motion. |
| 31 | **Nothing overlaps by accident.** | The final fix pass (`final-qa.md`) finds no text colliding with elements, no clipped or off-screen text and no near-miss alignment at five widths, at rest and mid-handover. |

## Moves (a menu; the genre file says which to pick)

These are design choices, not laws. Each genre file names its defaults. Pick one or two per site (three at most) and say why in the direction; using all of them is its own template.

| Move | What it is | Suits |
|---|---|---|
| Framed page (a frame choice, see `page-choices.md`) | Viewport as a black or white frame, sections as full colour fields on it (no border, nothing boxed inside); hero inset on scroll. A frame choice, never the default. Rules 0a and 0b win: the frame is the page edge, not a card | commerce, launch, brand |
| Collection as a world | A range you move through: numbered index of sub-pages, pannable field, names over video, wheel filmstrip | commerce, fashion, portfolio, studio |
| Big text, low load | Few words per screen at huge size, one idea at a time | SaaS, web3, fintech |
| Live object in the headline | A word or glyph that moves or swaps inside the h1 | AI, apps, brand |
| Hand-made detail | Custom SVG drawings, characters, drawn underlines, a bookish touch | food, education, commerce |
| Toy-like characters and objects | Warm mascots, chunky tactile icons, toy towns | food, apps, explainers |
| Texture on big surfaces | Grain, mesh, halftone on display type and fields (grain alone loses) | brand, editorial, studio |
| Studio-lit photography | High-contrast objects, B&W fashion, cut-outs | launch, fashion, commerce |
| Static and well built | No motion; contrast, colour and composition carry it | launch, games, editorial |
| Sticky stacking panels | Colour panels stacking as you scroll, no JS needed | events, brand |
| Cursor with a job | Hold-to-act ring, a label that follows over images | fashion, portfolio |
| Live notification corner | A small pill with one live event at a time | SaaS, launch, fintech |
| Colour per item | The page or tile recolours per book, product or project | editorial, portfolio, commerce |
| Screen bend | Big media and cards curve at their edges as they scroll, harder when fast (`pattern.screen-bend`) | studio, portfolio, brand, launch |
| Viewport edge blur | Top and bottom bands of the screen blur what scrolls through them (`pattern.edge-warp`) | editorial, studio, portfolio |
| Rainbow type-in | One closing line types in with a per-letter rainbow that cools to the text colour (`pattern.rainbow-type-in`) | studio, portfolio, brand, AI |
| Scroll image swap | A pinned frame where one image replaces the next as you scroll (`pattern.scroll-image-swap`) | portfolio, fashion, studio |
| Menu button morph | The menu button grows and morphs into the menu with its own motion (`pattern.menu-morph`) | portfolio, studio, brand |
| The act of making | The brand's mark edited live on screen: vector handles, cursor, selection box (`move.design-tool-hero`) | studio, portfolio, creative tools |
| One character, whole scroll | One drawn character walks through every chapter while the ground colour changes (`move.one-character-story`) | portfolio, culture, editorial |

Display type routes, best first (rule 14 picks one; rule 0c rules out the slop serifs, rule 0e puts classy type last): a light or regular grotesk at huge size, tightly tracked; a wide variable grotesk using its axes; a sans with character (ink traps, soft or chunky shapes, odd widths) that reads plain but has a face; a pixel or dot-matrix face; heavy condensed caps (demoted by rule 18, only as a named brand choice). Last, and only for a brand that must read classy (luxury, heritage): a thin elegant serif (rule 0e).

## Timing

These are the `glide` voice's numbers, the most common; the site's motion voice (`page-choices.md`) sets its own. Hover and press 120-200ms (spring press 450ms); text roll 400-500ms; reveals 700-1100ms on `cubic-bezier(0.16, 1, 0.3, 1)`; panels on `cubic-bezier(0.32, 0.72, 0, 1)`; scene changes 500-900ms on `power3.inOut`; heavy objects settle over 1.2-1.8s. Full table: `motion-system.md`.

## When the brief disagrees

The brief wins. Do it well and say in one line which rule you set aside.
