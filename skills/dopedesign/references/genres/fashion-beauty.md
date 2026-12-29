# Fashion, apparel and beauty

## This genre's taste
1. **Large images are the interface.** Hovering an image slides in its links ("See more", "Instagram") from the edge while the photo slowly scales.
2. **A cursor with a job.** Hold to open a look, a drop, or the cart; or a label that follows the cursor over images ("View", "Drag").
3. **A short, smooth intro** that lands on a full-bleed art-directed photo (a wordmark, a product filling with red, a logo filling with colour).
4. **The site moves as a whole.** Page transitions between looks (Barba or View Transitions), or a single-viewport world you pan or wheel through.
5. B&W or high-contrast photography plus one loud accent (red, electric blue); heavy condensed caps for drops.

## Motion kit (patterns from `../motion-system.md`)
**Must:** 6 image hover link slide, 11 intro landing on the hero, 14 page transitions, a heading entry, a hover move. **Often:** 7 hold to act for drops or the lookbook, a cursor label on images, a draggable or wheel-driven strip of looks (`Draggable` + inertia). **Eases:** `(0.25,1,0.5,1)`, `(0.65,0.05,0,1)`, `(0.19,1,0.22,1)`.

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame open, fields · footer index, ticker, big-ask · voice glide, liquid · hover underline-draw, roll, swap · headings line-mask, blur-focus.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): cursor with a job; studio-lit photography; collection as a world.

## Type
Heavy condensed caps (Thunder, Druk-style) for drops; a plain or wide grotesk for editorial lines (no slop serifs: rule 0c); tiny caps labels. A thin elegant serif only for a couture or heritage house, and last even then (rule 0e).

## Default skeleton
1. Intro (under 1.6s) into a full-bleed photo with the collection name.
2. A big paragraph statement on white with the logo mark.
3. The looks: large images in a varied grid or a draggable strip, each with hover links.
4. One hold-to-act moment (open the drop, reveal the campaign film).
5. Community or stockists as a ruled list.
6. Footer from the Choices line (an index of looks, a slow ticker, or the shop link as the big ask).

## Avoid
Stock e-commerce grid as the home page, thin spaced serif caps on beige, carousel arrows, discount banners.

## Checks
- [ ] Hold-to-act has a keyboard and tap path and shows progress.
- [ ] Every image link is reachable without hover on phones.
- [ ] Intro runs once per session and is skippable.
