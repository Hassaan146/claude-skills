# Editorial, publishers and long reads

## This genre's taste
1. **The page takes the colour of what you're reading.** Recolour per book, or give each story its own saturated tile.
2. **The object of the story, lit.** 3D books tumbling between titles; a story's central figure that builds as you scroll.
3. **Mixed-voice headlines:** a change of weight or colour inside one grotesk line (never an italic serif word: rule 0c); lede at 26-32px with the second sentence in grey.
4. **Reading is sacred.** Body 18-20px, 60-70 characters, nothing moves while it is being read, no texture on body text.
5. **A whole world** can be the index (an explorable map).

## Motion kit (patterns from `../motion-system.md`)
**Must:** a heading entry on titles only (never on paragraphs), a hover move on navigation, 14 page transitions that recolour (the next story's colour wipes in). **Often:** 8 books or covers as one set morphing between shelf, stack and single, a reading progress rule, a scrubbed figure (chart drawing in, map zooming). **Skip:** reactive blur on anything readable.

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame paper, fields · footer colophon, index, bookend · voice still, kinetic-type · hover underline-draw, wash · headings set, wipe, scrub-ink.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): colour per item; static and well built for article bodies.

## Type
Display: a big grotesk, a condensed sans, or a chunky playful display for indexes; no display serifs (rule 0c). Text: a low-contrast reading serif or a humanist sans. Pixel face or small caps for dates and figures only; no mono.

## Default skeleton
Index: few stories, big, each in its own colour, or one featured object that changes per item. Article: title block with the central image, big lede, single-column body with full-bleed breaks, one scroll-driven figure, next story as a big coloured tile.

## Avoid
Dense multi-column grids with a left rail, the same fade-up on every paragraph, tracked caps eyebrows on every section, distorted body text.

## Also
- few things per screen; edge blur is a good motion here, never over the text being read (rule 12).

## Checks
- [ ] Body 18-20px, line height 1.5-1.65, 60-70 characters.
- [ ] Figures have text alternatives; captions on images.
- [ ] Content is plain HTML (reader mode and print work).
