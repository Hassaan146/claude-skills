---
name: skill-router
description: Automatic skill dispatcher over the whole installed catalog. The instant it is invoked it turns on two overlays, CAVEMAN (short wording) and I-HAVE-ADHD (action first, numbered steps, state restated, no tangents). Then it checks the request against every installed skill, matches it to one or more CATEGORIES, and invokes the skills that fit, in order (a frontend request triggers all lead frontend/UI-UX skills, not one). It adds a visual for explanations and learning plans. Use when the user says "skill router", "use skill router", "/skill-router", "route this", "skill filter", or wants skills chosen automatically.
---

# Skill Router v3

The user never needs to know the catalog. The router checks all of it, every time.

## Step 0: overlays, always first

1. **caveman** (lite): invoke it with the Skill tool. Short wording, full accuracy.
2. **i-have-adhd**: this skill blocks the Skill tool, so Read its file and follow it:
   `~/.claude/plugins/cache/i-have-adhd/i-have-adhd/*/skills/i-have-adhd/SKILL.md`
   (fallback: `~/.claude/plugins/marketplaces/i-have-adhd/skills/i-have-adhd/SKILL.md`).

They work together: i-have-adhd decides the **shape** (next action first, numbered steps, "step 3 of 5", one next step at the end), caveman decides the **wording**. If they disagree, clarity wins. Both shape prose only. Code, files, pages and decks always come out complete.

If an overlay is already on in this session, do not load it again.
Turn off: "no caveman" / "stop adhd mode" / "normal mode".

## Step 1: check the whole catalog

Run this with the user's request as the argument. Leave out keys, passwords and personal data:

```bash
python3 ~/.claude/skills/skill-router/route.py "<the request in plain words>"
```

It prints up to 4 matching categories, an `INVOKE` list, and an `ADD IF THEY FIT` list. The categories live in `catalog.json`, next to this file. If the script cannot run, read `catalog.json` and match by hand.

## Step 2: choose

- Start from `INVOKE`. Drop a skill only when it clearly does not apply to this request.
- Read `ADD IF THEY FIT` and add every skill that does a real part of the job.
- The script matches words, not meaning. If a category is wrong, ignore it. If one is missing, add it.
- Several deliverables in one request means several categories. Cover each deliverable.
- Skills that do the same thing: take the best fit, not all of them.
- **Anything people will look at** (a new site, landing page, portfolio, redesign, profile README): `dopedesign` sets the direction, even if the user does not name it. The other frontend skills help build and check it. For small fixes to an existing screen, skip it.
- Prefer a skill that was never tried but fits over a familiar one that fits less.
- A one-line question needs no skills beyond the overlays.

## Step 3: add a visual when it helps

| Request | Add |
| --- | --- |
| Explain a topic | explainer-graphic or visual-page-builder |
| Learning plan | learning-path-generator, then workflow-visualizer |
| A process or system | workflow-visualizer |
| Numbers or a comparison | dataviz or slide-deck-builder |

Skip it for "text only" and for short answers.

## Step 4: announce, then run

One line first:
`route: [caveman + adhd] systematic-debugging → senior-backend → verification-before-completion`

Order: research → plan → create → polish → visualize → review and verify.

**Announced means invoked.** Call the Skill tool for each skill on the line, and follow what it loads, before writing the final answer. If you skipped one, invoke it and redo that part.

## Step 5: receipt

End every routed reply with:
`used: caveman ✓ adhd ✓ systematic-debugging ✓ senior-backend ✗ (failed to load)`

## Rules

- Never invent skill names. Use names from the script or the session's own skill list.
- Never ask which skill to use. Ask only when the request itself is unclear.
- Work first: loading skills must not replace doing the task.
- Safety beats style. Warnings and confirmations for risky actions are written in full.

## Upkeep

- After adding or removing skills, run `python3 ~/.claude/skills/skill-router/route.py --check`. It lists skills no category covers.
- To add a skill to the router, put its name in `lead` (always used for that category) or `more` (used when it fits) in `catalog.json`.
- Archived skills are in `~/.claude/skills-archive/`. To bring one back: `mv ~/.claude/skills-archive/<name> ~/.claude/skills/`, then add it to `catalog.json`.
