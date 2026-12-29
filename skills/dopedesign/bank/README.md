# Design-type bank: the catalog of design types the skill combines

The bank is every design type the skill knows (frames, footers, motion voices, hovers, heading entries, signature shapes, motion patterns, moves, display type routes), each with the genres it fits and what it pairs with or conflicts with. `combine.mjs` picks a combination that fits the genre, breaks no pairing rule, and is as far as possible from every site built before. The menus in `../references/page-choices.md` stay as the readable prose; this folder is the machine-readable source the combiner uses.

## Files

| File | What it is |
|---|---|
| `slots.json` | The slots: **core** (frame, footer, voice, hover, heading: one each, they make the `Choices:` line), **site** (nav, palette, layout: one each, added to the `Choices:` line, never the previous site's), **suggest** (signature, pattern, move, type: proposed, the direction can override), **open** (hero, scroll, colour, cursor, transition, loader, imagery: the combiner proposes one from each), **calm_genres** (genres that never get `loud` entries: SaaS), **banned**. |
| `entries/<slot>.json` | One file per slot, `{ "slot", "question", "entries": [...] }`. |
| `history.jsonl` | One line per site built: its genre, five choices, signature shape and the verdict. Starts empty. |
| `combine.mjs` | `pick`, `check`, `record`, `validate`. |

## Entry schema

```json
{
  "id": "footer.bookend",                // "<slot>.<name>", unique, kebab-case; the name is what goes in the Choices line
  "name": "Bookend",
  "summary": "One or two sentences: what a visitor sees.",
  "how": "Trigger, eases, durations (optional).",
  "tags": ["story", "scrub"],            // free words, for search and future clustering
  "fits": ["education-culture", "saas"], // genre file names (references/genres/*.md) where this is on the shortlist
  "avoid": ["fintech"],                  // optional: never pick for these genres
  "trigger": "scroll",                   // footers: scroll | pointer | time | click | drag | none | scroll+pointer
  "ease_family": "expo-out",             // voices: used to keep footer and hero motion apart
  "bordered": false,                     // frames: true needs a reason from the brand
  "loud": false,                         // flashy motion: never picked for calm_genres (SaaS) unless --wild
  "rare": false,                         // a fifth of the weight and flagged (nav.floating-pill)
  "opt_in": "apple",                     // only when that flag is passed (--apple); then it wins its slot
  "tone": "light",                       // palettes: light | dark | colour
  "tokens": { "ground": "#F2F0EA", "ink": "#121211", "muted": "#6B6A66", "accent": "#FF4F00" },  // palettes: hex values
  "pairs": ["voice.physical"],           // optional: good together (small score bonus)
  "conflicts": [{ "id": "voice.still", "why": "a physics finale is not still" }],  // never together
  "requires_any": ["voice.still", "frame.paper"],   // optional: only with at least one of these
  "detect": "How to spot it in a build (banned entries).",
  "confidence": "high | medium | low | provisional",
  "status": "active | candidate | banned | retired"
}
```

Only `active` entries are picked; `candidate` is for a type that still needs trying.

## How the skill uses it (step 4, the Choices line)

1. `node <skill>/bank/combine.mjs pick --genre <genre> --root <project folder>`. It reads `history.jsonl` and every `DIRECTION.md` with a `Choices:` line under the project folder, then prints three combinations that really differ from each other, each with the reasons and a signature shape, two patterns, one move and one type route to try.
2. Pick one of the three for this brief (or write your own) and copy its `Choices:` line into the direction. The signature shape is only a starting point: the moment still comes from the brand's own object and verb (`signature-motion.md`).
3. `node <skill>/bank/combine.mjs check --genre <genre> --choices "<the line>"` if you changed anything by hand.
4. After the user has seen the build: `node <skill>/bank/combine.mjs record --site "<name>" --genre <genre> --choices "<the line>" --signature <shape> --verdict kept|rejected|built`. A rejected build still counts, so the next site can't come out like it either.

Flags: `--apple` is for a brief that asks for an Apple look: the `opt_in: "apple"` entries (`layout.object-to-interface`, `palette.apple-grey`) win their slots, the `inset` frame loses its bordered penalty and the floating pill its rare one. Without it none of them come up. `--wild` lets up to three of the five come from outside the genre shortlist (default: at most one), for when the user asks for something completely different. `--bordered` allows the `framed` and `inset` frames without the extra penalty; the direction must still give the reason. `--classy` is only for a brand that must read classy (luxury, heritage): without it, entries marked `"classy": true` (the thin elegant serif) never come up, and with it they still get the lowest weight, so they come last (general rule 0e). `--seed N` repeats a run. `--json` for scripts.

If Node is not available, do the same by hand: read the genre's `fits` in the entry files, drop anything that conflicts or repeats the last build's footer or voice, and make sure the line shares at most two of five with every row in `history.jsonl`.

### The rules the combiner enforces

- Only `active` entries; never a `banned` one.
- Every `conflicts` and `requires_any` holds.
- Footer and voice differ from the last site built (not counting rejected ones); the core five share at most two with **every** earlier site, rejected ones included.
- At most one of the five from outside the genre shortlist (three with `--wild`).
- Bordered frames are rare: low weight, flagged in the output, and the direction needs a reason.
- Values used in the last five builds lose score, newest most, so the bank's whole range gets used.
- Nav, palette and layout never repeat the previous site (built or rejected) or the last built one; a palette on the same tone (light, dark, colour) as the last two sites loses most of its weight; the alternatives in one run get different site picks.
- Calm genres (SaaS) never get `loud` entries without `--wild`; the floating pill is `rare`; `opt_in` entries need their flag.
- `check` and `record` warn when nav, palette or layout is missing from the line, so the next pick can move away from it.

## Parts of a site, and where each lives

Every part of a page has a slot, so a direction can name a measured idea for each one (direction line 11, **Parts**):

| Part | Slot(s) |
|---|---|
| First screen | `hero`, plus `loader` for the first visit |
| Header / navigation | `nav` |
| Scrolling | `scroll` (feel and what rides on it), `pattern` (scroll-driven pieces), `layout` (rhythm) |
| Section and page changes | `transition` |
| Pointer | `cursor`, `hover` |
| Headings | `heading`, `type` |
| Colour and pictures | `colour`, `imagery` |
| The one moment | `signature` |
| The end | `footer` |
| Overall motion | `voice` |

Each entry's `how` carries the numbers to build it with (durations, eases, stagger, lerp).

## Adding entries

1. Find the slot in `entries/<slot>.json` and add an entry with the same shape: `fits` from the genres it suits, `status: candidate` until it has worked once, then `active`.
2. Add `pairs` and `conflicts` you can defend in one line each.
3. For core slots, add it to the menu in `references/page-choices.md` and to the **Choices** line of the genre files it fits.
4. Run `node bank/combine.mjs validate`: it fails on unknown ids, bad genres, and a genre Choices line that names something the bank doesn't have.

Something that must never ship goes in `entries/banned.json` with a `detect` line saying how to spot it in a build, plus the matching rule in `general.md`.

## Where history lives

`history.jsonl` sits in the installed skill folder, so reinstalling the skill clears it. Sites still count without it, as long as their `DIRECTION.md` with a `Choices:` line sits under the `--root` folder you pass to `pick`.
