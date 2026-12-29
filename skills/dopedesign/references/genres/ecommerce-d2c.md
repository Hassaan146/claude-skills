# Shops and D2C brands (objects, goods, apparel basics, pets, home)

## This genre's taste
1. **Framed and overlaid, when you choose it.** A page frame is one option (`framed`), not every shop's: a black (or ink) frame around the viewport, sections as rounded colour fields (16-28px radius, no border, nothing boxed inside: rule 0a) sitting on it, the hero panel inset a few pixels as you scroll. The page feels like objects laid on a table.
2. **Fun and reactive.** Buttons squash and spring, product images tilt toward the cursor a few degrees (the photo only, never a label; no tilted stickers or badges, rule 0b), a Lottie character reacts.
3. **The range is a world.** If there are many products or drops, give each its own little page of equal weight and an index that is fun to scan (a numbered list of drops in big condensed caps, not mono) instead of a category grid.
4. **The packaging is the hero** (the label unbends into the page).
5. One loud accent from the product, or a colour per product.

## Motion kit (patterns from `../motion-system.md`)
**Must:** a hover move with spring press, a heading entry, 6 image hover link slide on product shots. **Often:** 11 logo-fill intro under 1.2s, 14 page transitions between product pages, Lottie mascot. **Skip:** 3D unless the product is the object (`../3d-product.md`).

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame framed, open, fields · footer burst, index, toy-pile, drawn-scene · voice physical, snap · hover fill, nudge, roll · headings char-tilt, line-mask.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): collection as a world; colour per item; framed page only with a reason (see Choices).

## Type
Chunky friendly grotesk or condensed display at 80-140px; bracketed micro labels for UI ("[ Bag 0 ]"); a condensed grotesk with tabular numerals for numbered indexes (no mono).

## Default skeleton
1. Hero (a framed panel if you chose `framed`, otherwise full-bleed): product photo or packaging, staggered two-line headline, one CTA with a real verb.
2. The signature product moment (unwrap, pour, unfold), scrubbed.
3. The range: varied sizes, each with its own backdrop colour; price and add-to-bag visible without hover.
4. One accent panel with one big line.
5. Reviews only if real; otherwise origin or method with a drawn diagram.
6. Footer: one from the Choices line (a burst of the goods, an index with image previews, a pile of draggable products).

## Avoid
Stock Shopify: hero carousel, three equal category tiles, grey product cards, discount popup on load, trust-badge strip.

## Also
- the product photographed like an object is the page; a plain category grid is forgettable.

## Checks
- [ ] Price and add-to-bag visible on every product without hover; bag one tap away on phones.
- [ ] Hover effects have a tap equivalent or are not needed on touch.
- [ ] Placeholder photos say what the shot should be.
