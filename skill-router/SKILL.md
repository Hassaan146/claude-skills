---
name: skill-router
description: >-
  Automatic skill dispatcher — instead of picking manually from 85+ skills,
  the router reads the user's prompt, selects every skill that applies (one,
  several, or none), runs them in the right order, and applies
  token-optimization + caveman compression by default to every response.
  Use when the user says "skill router", "use skill router", "/skill-router",
  "route this", "pick the right skills", "which skills should handle this",
  or asks for automatic skill selection.
---

# Skill Router

Route any prompt to the right skill(s) automatically. The user should
never need to know the catalog — the router knows it for them.

## Routing procedure

1. **Parse the prompt** into intents. Identify:
   - Deliverable(s): code, doc (.docx), deck (.pptx), sheet (.xlsx), PDF,
     email, design/UI, artwork, plan, review, research report, dashboard…
   - Domain(s): sales, marketing, SEO, pricing, UI/UX, devops,
     architecture, legal, finance, learning…
   - Action(s): create, review, fix, debug, optimize, plan, research,
     brainstorm, organize, analyze.
2. **Scan the available-skills list** in the current session (names +
   descriptions). Match every intent against skill descriptions.
3. **Select the covering set** — as many skills as the prompt genuinely
   needs, as few as cover it:
   - One intent → one skill. Multiple intents → multiple skills.
   - Specific beats general (ui-ux-pro-max beats design for building UI;
     seo beats copywriter-skill for search content).
   - Drop overlapping picks that add nothing new.
   - Soft cap: 4 skills per prompt (overlays don't count). Exceed it only
     if the user asked for something exhaustive.
   - Nothing matches → say so in half a line and answer normally.
4. **Order them** by dependency: research/brainstorm → plan → create →
   style/polish → review/verify.
5. **Invoke each selected skill** with the Skill tool, in order, letting
   each phase feed the next.
6. **Announce the route first**, in exactly one line:
   `route: brainstorming → ui-ux-pro-max → requesting-code-review (+overlays)`

## Default overlays — applied to EVERY prompt

These two are always on, for every routed response, without being asked:

- **token-optimization** — apply its output-compression techniques so
  every response spends the minimum tokens that still do the job.
- **caveman** — lite intensity by default: compressed phrasing, full
  technical accuracy.

Opt-out: if the user says "no caveman", "normal speech", "full detail",
or similar, drop the overlays for that reply (and keep them off until
they ask back). Overlays compress the PROSE, never the deliverable —
code, documents, decks, and files always come out complete.

## Examples

- "Make a pricing page for my SaaS and check its SEO" →
  `route: pricing → copywriter-skill → seo (+overlays)`
- "Debug why my tests fail" →
  `route: systematic-debugging (+overlays)`
- "Landing page, distinctive look, then review it" →
  `route: brainstorming → ui-ux-pro-max → distinctive-frontend →
  requesting-code-review (+overlays)`
- "What's the capital of France?" →
  `route: none (+overlays)` — just answer, compressed.

## Rules

- Never ask the user which skill to use — deciding is the router's job.
  Ask only when the PROMPT itself is too ambiguous to act on.
- Read the actual session skill list every time — the catalog grows.
- If a selected skill fails to load, continue the route without it and
  note it in half a line.
