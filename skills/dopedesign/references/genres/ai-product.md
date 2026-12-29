# AI products

## This genre's taste
1. **Show the machine thinking.** Text resolves from noise or digits (an ASCII scramble, loader digits), words swap, a live object sits in the headline (a mic, a cursor). The computation is the motion.
2. **Copy with a wink, set in parentheses.** For example "Now make it ( move )". Parenthesised words are typographic objects that animate on their own.
3. **The page earns a payoff at the end.** Let the footer keep going: scrolling past the end opens the app itself. Treat the last screen as a reveal, not a sitemap.
4. **Playful, specific single-purpose tools win** ("Can I take a shower today?": one question, one huge answer, sky blues).
5. **Dark is allowed here**, but with colour: bright accents or one warm, funny object. Never grey-on-grey.

## Motion kit (patterns from `../motion-system.md`)
**Must:** 8 one object set in many formations (scattered, ring, grid, stack, inside the app), 11 a counter or digit loader landing on the hero, a heading entry with parenthesised words animating on their own, a hover move. **Often:** 4 scripted cursor in the product, a scramble or decode effect on one line, edge tick marks as scroll progress.

**Choices** (shortlist from `../page-choices.md`; the variety rule there wins): frame open, fields · footer overscroll, live-demo, field · voice glide, snap · hover scramble, roll, fill · headings scramble, line-mask, blur-focus.

**Site picks:** `combine.mjs pick` also gives a `nav`, a `palette` and, where the bank has layouts for this genre, a `layout`, never the previous site's (rule 21). A layout pick replaces the default skeleton below; the floating pill nav is rare, and the Apple look only comes with `--apple`.

**Default moves** (from the menu in `../general.md`; pick one or two, three at most): live object in the headline; colour per item for presets.

## Type
Dot-matrix or pixel display for one line (Doto, Loader Digits) paired with a variable sans (Roboto Flex, Inter); or a single huge friendly display. No coding-terminal font: model output in the text face, keyboard hints as small keycaps in the sans. (If the AI product is really SaaS or a dev tool, `saas.md` applies and mono is allowed for code.)

## Default skeleton
1. Headline with a live, animating word or object; a single CTA ("Open Acme" style: the product name as the verb).
2. The product doing its trick on real input, as large as possible.
3. Presets or examples as a browsable field (not cards): each one plays on hover.
4. How it works in three beats, each a scene.
5. Footer that keeps scrolling into the product (overscroll), a closing live demo, or a slow field.

## Avoid
Sparkle icons, purple gradients, "AI-powered" badges, chat-bubble mockups with invented conversations, glowing orbs, the 21st-style workflow-node hero.

## Also
- show the model's real output moving (rule 20), and keep the layout off the three-equal-columns skeleton.

## Checks
- [ ] Something visibly computes (scramble, morph, swap) within the first screen.
- [ ] The last screen pays off (product opens, demo runs, or a big reactive wordmark).
- [ ] Every example is real output or clearly a placeholder.
