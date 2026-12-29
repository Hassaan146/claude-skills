# Web3, crypto and protocols

## This genre's taste
1. **Big text, one idea per screen.** Lines fill the width; there's little else. The calm makes crypto feel safe.
2. **The footer reacts** (GSAP with SplitText, CustomEase and Draggable, or a GLSL canvas).
3. **Friendly objects, not tokens:** 3D collectibles, or the brand's glyph inside the headline.
4. **Thesis sites can be hairline and quiet** (serif wordmark, quiet UI, keyboard hints; set the UI in a grotesk, not a coding font).
5. Colour: lavender and olive dusk, pure B&W hairlines, or one neon used once.

## Motion kit (patterns from `../motion-system.md`)
**Must:** a heading entry at display size, a hover move, and a footer that reacts to the hand (swelling letters are one way; draggable objects or a field are others). **Often:** a live object inside the headline, 10 number flip on network stats, `Draggable` objects with inertia. **Eases:** `(0.165,0.84,0.44,1)` and `(0.65,0,0.35,1)`.

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame open, grid, stack · footer under-reveal, toy-pile, field · voice kinetic-type, snap · hover axis, scramble, roll · headings axis-sweep, scramble.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): big text, low load; live object in the headline.

## Type
Huge grotesk at 120px+ with tight tracking, or a serif wordmark with a quiet grotesk UI. No coding-terminal font.

## Default skeleton
1. One huge line and one CTA.
2. What it does in three big lines, each its own screen.
3. The product or protocol as a simple diagram that redraws.
4. Developers: a code block with a copy button.
5. A footer that reacts, from the Choices line.

## Avoid
Neon gradients, glowing coins, rocket and moon imagery, roadmap timelines with emoji, TVL claims without a source.

## Checks
- [ ] Every stat is sourced and dated, or removed.
- [ ] Wallet or app CTA works on phones.
