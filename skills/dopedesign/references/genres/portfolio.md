# Portfolio (one person: designer, director, photographer, developer)

## This genre's taste
1. **The work is the interface.** Names, titles or tiles that bring the work up behind them: hover or auto-cycle a project name and its video fills the background (Lenis + View Transitions, single viewport).
2. **Smooth over clever.** Lenis scroll, page transitions, split headings, nothing janky. "Smooth and motion lovely" is the bar.
3. **Few items, big.** Five names, not thirty thumbnails. Single viewport on desktop is fine.
4. **Colour per project** (one tile each) or one strong field; never black with grey micro labels only.
5. **A personal oddity.** A hidden game, a glass avatar, a pixel title: one thing only this person would make.

## Motion kit (patterns from `../motion-system.md`)
**Must:** 13 names over moving pictures, 14 page transitions into each project, a heading entry, a hover move. **Often:** 8 projects as one set morphing (helix, grid, stack) on a pinned stage, a cursor label "View", 11 a name-assembling intro under 1.2s, a wheel- or drag-driven filmstrip. **Skip:** skills bars, logo walls.

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame open, fields · footer index, big-ask, bookend · voice glide, kinetic-type, still · hover roll, underline-draw, swap · headings line-mask, wipe, set.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): collection as a world; colour per item.

## Type
Either almost none (small narrow grotesk or small-caps labels) or the name as the hero in a characterful face (pixel, thin monogram, huge grotesk).

## Default skeleton
**A. Names over video:** one screen, 4-6 project names large, background video crossfades per name, small about and contact links in the corners.
**B. Bento index:** one screen of colour tiles with pixel titles; tiles light up in sequence on load.
**C. Filmstrip:** full-bleed work one at a time, wheel or arrows advance, thumbnails at the edge.
Then: project pages with a big title, credits as a ruled list, media at varied scales, "next project" as a full-bleed tile.

## Avoid
About-me hero with a headshot, skills bars, "Let's work together" band, faint grey diagrams, one mono line on black.

## Also
- a portfolio is a story you scroll (rule 19), not a one-screen index. Good bank picks: `move.one-character-story`, `pattern.scroll-image-swap`, `pattern.menu-morph`, `nav.dock`, `loader.word-cycle`. A rounded variable humanist sans (Google Sans Flex) is a valid display face here.

## Checks
- [ ] Four or more projects reachable in one tap from the first screen.
- [ ] Videos are muted, inline, compressed, with posters; paused off screen.
- [ ] Single-viewport layouts become a scroll list on phones; keyboard moves through projects.
