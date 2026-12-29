# Fintech, banking, VC and investment

## This genre's taste
1. **Tactile money objects doing their job:** a receipt scanned by a dot-matrix line, a card tapped, a statement printing. Not coins or shields.
2. **Classy grid borders.** A strict hairline grid with vibrant colour fills inside cells. Structure reads as trust.
3. **A burst of real widgets** (prices, positions, cards) flying in around one line, and a footer that fills with the brand's colours (a shader, rendered at half resolution: broad colour bands, never a glow, halo or soft orbs, rule 0d).
4. **Live data in tabular numerals** (the sans, not a coding font) as a ticker, real or labelled sample.
5. Warm off-white with an acid accent, or black with one pastel gradient card.

## Motion kit (patterns from `../motion-system.md`)
**Must:** 10 number flip on every figure, a heading entry, a hover move. **Often:** 4 scripted cursor through the product, 5 live notification corner (a payment received), widgets bursting from a point on scroll (`stagger: { from: "center" }`, `back.out(1.4)`), hairline grid drawing in. **Skip:** 3D coins, glows.

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame grid, open · footer field, burst, live-demo · voice snap, mechanical · hover fill, roll · headings line-mask, scrub-ink.

**Site picks:** `combine.mjs pick` also gives a `nav`, a `palette` and, where the bank has layouts for this genre, a `layout`, never the previous site's (rule 21). A layout pick replaces the default skeleton below; the floating pill nav is rare, and the Apple look only comes with `--apple`.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): live notification corner; big text, low load.

## Type
A serif wordmark with a quiet grotesk UI (restrained, without mono), or a friendly custom grotesk; tabular figures everywhere. No coding-terminal font.

## Default skeleton
1. Headline with a promise + one field + accent CTA.
2. The money object doing its job, animated.
3. Product in use (cursor demo) on a hairline grid with colour fills.
4. Live ticker; case studies with one real figure each.
5. Footer from the Choices line (a widget burst or a colour field suit it best).

## Avoid
Bank blue, shield icons, handshake photos, glowing coin renders, dark glass cards with purple glow, invented AUM, user counts or returns.

## Checks
- [ ] Every number is real or labelled as sample.
- [ ] Legal and risk text present and readable.
- [ ] Shader footer pauses off screen and has a static gradient fallback.
