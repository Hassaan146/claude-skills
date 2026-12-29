# The $500k bar: how a site reads as expensive, and motion matched to its audience

The aim: a site that looks as if it cost $500,000, even when it is simple, with no generated-looking motion anywhere.

Read this before step 4 (direction) and again at step 6 (critique). It is written as the motion director of a studio known for two things: motion nobody else ships, and putting the right motion in front of the right audience.

## What an expensive site has that a cheap one doesn't

Expensive is not more effects. A $500k site can be simple, even static. What the money buys is **decisions carried all the way through**. Check each one:

1. **One idea, pushed to the edge.** Picture a whole page that is one chrome wordmark being edited live (vector handles, a cursor) that shatters into a mosaic of gradient tiles and becomes the work list. One object, one story, no second concept. If the page needs a paragraph to explain its idea, it has two.
2. **Continuity instead of cuts.** Things become the next thing: a screen warps into a phone, a footer over-scrolls into the app opening, tiles carry into the project panels, a name brings its own video. Plan the page as a chain of transformations (shared elements, morphs, one object travelling), not as sections that fade in. A cut is a choice, used on purpose (a hard ground change between chapters), never the default.
3. **One motion voice, measured.** Every move on the page comes from one ease family and a duration scale tied to distance and size: small things 150 to 300ms, panels 500 to 800ms, scene changes 900 to 1400ms. Keep to one family (expo-out or overshoot) with staggers of 20 to 90ms. A page where every element has its own easing reads as assembled from snippets.
4. **Choreography tells the reading order.** Things arrive in the order you should read them, staggered (20 to 45ms per letter or tile), never all at once and never all with the same delay. The headline lands first, then the proof, then the action.
5. **Weight.** Scroll has inertia (Lenis at a lerp of 0.08 to 0.1, a glide of about one second after the wheel stops). Big things move slower than small things. Overshoot is for small UI only (about 8% on an icon). Anticipation before a big move, a settle after it, a held beat at the end of a sequence (`motion-weight.md`).
6. **The edges are designed.** Money shows in the places a template forgets: the cursor (a ring with a job, a label follower with ~150ms lag), the menu button (it morphs), the notification corner, the scrollbar or a progress dot, the image loading (no pop-in: a colour field or blur-up that resolves), the 404, the reduced-motion state, the footer. Every one of those is a small authored moment.
7. **Real things on screen.** Shot product, real UI recorded or rebuilt in HTML, real video of the thing, real type set at display size with tracking corrected by eye (a grotesk at 288px tracks -20px, about -7%). No stock, no generated pictures, no placeholder gradients pretending to be product.
8. **Frame rate is part of the design.** 60fps on a mid laptop, time-based motion so a 144 Hz screen is not twice as fast, nothing that stutters on the heaviest scroll. A beautiful moment at 30fps is a cheap moment.
9. **Restraint per screen.** One focal point, one moving thing that matters, one accent. The rest is still so the moving thing reads. Expensive sites are calm between their moments.
10. **Type does the heavy lifting.** Big (96px or more on desktop), light or regular weight, sentence case, tight tracking, a face with character (KH Teka, Google Sans Flex). Symbols and logos set inside the words (rule 23).

## What makes motion look AI-made (never ship these)

These are the motion tells of generated sites. Each one alone is enough to make the page read as slop. The `banned` bank and `build-checklist.md` check for them.

- **Fade-up on everything.** Every section rises 40px and fades in over 600ms on `ease` as it enters. The single most common tell.
- **One stagger for the whole page.** The same 100ms stagger on cards, words, logos and list items.
- **Hover scale 1.05 on every card**, with a shadow growing under it.
- **Parallax on random images** at random speeds, with no reason in the story.
- **Floating gradient blobs, orbs, glows, particle fields** (rule 0d), and the aurora or gradient-blur background from a component gallery.
- **A typing effect or word rotator in the hero** for no reason ("We build *websites* / *apps* / *brands*"), unless the brand's own story is typing.
- **A marquee of client logos** and a counter strip of invented numbers.
- **Gradient text shimmer** sweeping across a headline.
- **A spinning 3D icosahedron, torus or abstract glass object** that is not the product.
- **Scroll-jacked horizontal card carousels** that fight the wheel.
- **Long blank intros** that end on a template hero.
- **Motion that ignores the content**: the same animation on a price, a quote and a photo.

The test: if you could swap this site's motion onto any other site in the same template and nothing would look wrong, the motion is slop. Expensive motion only fits its own content.

## Right motion for the right audience

A motion studio's real skill is knowing who is watching. The same move that delights a design studio's clients annoys a CFO. Pick the row for the site's audience (not its genre: a fintech for teenagers is the youth-culture row), take its tempo and its signature direction, and say in the direction which row you used.

| Audience | What they need to feel | Tempo and voice | Signature directions | Never |
|---|---|---|---|---|
| Developers, technical buyers | It works, it's fast, someone careful built it | `snap`: 150 to 300ms, expo-out, short staggers, instant hovers. Scroll native or a light glide | The product running (cursor demo, real UI rebuilt in HTML, a terminal that types real commands), keyboard hints, one machined object | Intros, slow reveals, decorative 3D, playful bounce on serious UI |
| Finance, banking, B2B money | Trust, control, precision | `mechanical` or `still`: holds then moves, number flips, no overshoot, 300 to 600ms | Big text with low load, figures that roll digit by digit, one reactive surface | Wobble, overshoot, toys, glow |
| Creative buyers (studios, portfolios, agencies) | Taste and nerve: "these people can make anything" | `glide` with one bravura moment: Lenis, 800 to 1400ms scene changes, a designed intro under 1.6s, a cursor with a job | A wordmark or object that transforms, screen bend, edge blur, blob-forming type, names over video, page transitions | Template sections, timid motion, one-screen splashes of tiny type |
| Youth culture, fashion, streetwear | Energy, attitude, new | `kinetic-type`: hard cuts, quick image swaps, text that slides and rolls, sound-like rhythm | Image slides with a bar from the edge, hold-to-act cursor, big cropped photography, menu morph | Slow luxury fades, thin serif (rule 0e) |
| Shoppers for warm everyday goods (food, pets, home) | Joy, appetite, care | `physical` or `hand-drawn`: drops, pours, things that land with weight; drawn strokes that write themselves | A liquid or object from the product, drawn SVG characters, reactive toys, a burst of products | Stock lifestyle video, corporate grids |
| Health and wellness | Calm, safety, competence | `liquid` slow: 900 to 1600ms morphs, long eases, one breathing loop | The screen or the body morphing into the device, components assembling into the product | Drone nature video, thin centred caps, ghost buttons, blur glows |
| Hardware and product launch | Desire for the object | `glide` into `physical`: the product lit, turning, taking apart and reassembling with weight | Take-apart, studio light sweeps, the product filling with colour | WebGL showcase with no page around it |
| Learners, culture, nonprofit, kids | Curiosity, warmth, clarity | `hand-drawn` or `still`: paced for reading, drawn transitions, a bookish touch | An illustrated scene that explains as you scroll, a character that walks the page | Fast cuts, dense motion while reading |
| Event and festival goers | Hype, date, place | Loud: colour fields, giant type, tickers, hard ground cuts, fast staggers | The date or poster as the hero, a ticker footer, type that fills the screen | Corporate conference template, speaker card grid |
| Crypto and web3 users | Confidence without noise | `snap` or `still` with one reactive surface; big text | A footer or hero that answers the pointer, widgets that burst into place | Neon, wireframe globes, glow |

## The critique questions (step 6)

Ask these as the motion director, out loud, before shipping. A "no" is a finding.

1. Would the client screenshot the first screen and the signature moment to show a friend?
2. Can you name the one idea in one sentence, and does every moving thing serve it?
3. Does at least one thing on the page become another thing (continuity), not just appear?
4. Is there exactly one ease family on the page, with durations that grow with size and distance?
5. Do the staggers tell the reading order, and do they differ by role (letters faster than panels)?
6. Is the scroll weighted (glide, inertia) and does the page hold 60fps on the heaviest section?
7. Are the edges designed: cursor, menu button, image loading, footer, reduced motion, phone?
8. Does the motion fit the audience row you picked, and would it be wrong on a different site?
9. Which of the AI tells above is on the page? Remove it.
10. What would you cut to make the moment land harder? Cut it.
