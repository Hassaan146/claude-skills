# Weighted motion: how to make it feel expensive, not generated

The same idea can read as slop or as expensive. Forty thin wandering wires that snap into lanes look generated. Five heavy black slabs that drop in, settle into lanes, and one that lifts, hits the orange rail, is held and set back down, look designed. The difference is weight. This file is the lesson.

## Why generated motion looks generated

- **Many thin things.** Dozens of hairlines, particles, dots or noodles. Nobody can look at forty things, so nothing is the subject. It reads as a screensaver.
- **Everything moves all the time.** Perpetual sine wobble, ambient drift. No stillness means no moment.
- **Uniform timing.** Every element on the same curve, same duration, same delay step. Real objects with different masses don't move together.
- **No cause and effect.** Things fade or slide because the page scrolled, not because something pushed them.
- **Linear or default easing.** `ease`, `linear`, or one `power1` everywhere.
- **Effects instead of objects.** Glow, blur, gradients and noise standing in for a thing you could hold.

## What weighted, art-directed motion does instead

1. **Few, bold, solid elements.** Three to seven objects with real size (a slab, a book, a label, a bottle). Each one large enough to read at a glance and to carry a label.
2. **One focal point per beat.** At any moment the eye knows where to look. Stage the story in beats: arrive, settle, tension, impact, resolution, hold.
3. **Mass through timing.** Bigger things take longer and start slower: `power3.inOut` or `power4.out` over 1.2-1.8s for arrivals and settles. Small UI responses stay quick (120-200ms).
4. **Anticipation, effort, impact, settle.** Before a big move, a small move the other way (a 10px dip). Effort is an ease-in (`power2.in`). Impact is short (100-150ms) with a squash (scaleY 0.8-0.9). The thing that got hit gives a few pixels and recovers on `elastic.out(1, 0.45)`. The mover settles on `back.out(1.1-1.2)`. No bounce anywhere else.
5. **Stagger with intent.** Not `0.1` in order: `from: "end"`, `from: "random"` for things dropped, or by distance. Overlap so several objects are mid-move together but never in sync.
6. **Stillness is part of the motion.** Objects come to rest and stay at rest. End every scrubbed sequence with a held beat (an empty tween of 0.6-1s) before the pin releases.
7. **Inertia on scroll.** Scrub with lag (`scrub: 1` to `1.4`) and Lenis smoothing, so the scene catches up with the hand like something heavy. Never `scrub: true` for a hero.
8. **Composition first.** Lay out the final frame on the grid, then design where things come from. The start state is a deliberate composition too (a dropped stack of planks), not random positions.
9. **Colour as event.** In a black-and-white page, the signal colour appears only when something happens (the rail lands, the call is held). It's earned, not ambient.

## Default stack

- **GSAP + ScrollTrigger** for all page motion: timelines with labels, scrubbed pins, `gsap.matchMedia()` for phone vs desktop choreography, `ScrollTrigger.batch` for section reveals.
- **Lenis** for smooth scrolling on story sites, driven by GSAP's ticker so there is one loop:

```ts
const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

- **Astro** as the framework for marketing and brand sites: components, zero JS by default, scripts bundled per component, static output that any server can host. Put the motion in `src/scripts/*.ts` and import it from a component's `<script>`.
- Deviate when: the project already has a framework (use it); the page is app UI (use the framework's own transitions, keep GSAP for a hero only); the site is one static page with almost no motion (plain HTML and CSS is fine); or the user asks for something else.

## Skeleton of a scrubbed story (GSAP)

```ts
const tl = gsap.timeline({
  defaults: { ease: "power3.inOut" },
  scrollTrigger: { trigger: stage, pin: ".frame", start: "top top", end: () => "+=" + innerHeight * 3.4, scrub: 1.1, invalidateOnRefresh: true },
});
tl.addLabel("order", 0)
  .to(items, { x: 0, y: 0, rotation: 0, duration: 1.6, stagger: { each: 0.16, from: "end" } }, "order")
  .addLabel("rail", 2.4)
  .to(rail, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out" }, "rail")
  .addLabel("reach", 3.6)
  .to(hero, { y: 10, duration: 0.35, ease: "power2.inOut" }, "reach")              // anticipation
  .to(hero, { y: () => -lift(), duration: 0.9, ease: "power2.in" }, "reach+=0.35") // effort
  .addLabel("hit", "reach+=1.25")
  .to(hero, { scaleY: 0.82, duration: 0.12, ease: "power2.out" }, "hit")           // impact
  .to(rail, { y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" }, "hit+=0.12")     // the wall gives
  .to(hero, { y: 0, scaleY: 1, duration: 1.1, ease: "back.out(1.15)" }, "hit+=0.35") // settle
  .to({}, { duration: 0.8 });                                                       // hold
```

- Animate `x`, `y`, `rotation`, `scale`, `autoAlpha` only. Use function values and `invalidateOnRefresh` so positions recompute on resize.
- Arrival on load is a separate, short timeline; force it to finish (`onEnter: () => intro.progress(1)`) when the scrubbed one starts.
- Reduced motion: skip both timelines and `gsap.set` the final state; no pin.

## Measured

The five-slab hero (Astro + GSAP + Lenis, DOM slabs instead of a canvas): 60 fps with 0 frames over 20ms while scrolling the hero, at desktop and phone size, with the CPU slowed 4x. A canvas version with forty lines needed an automatic resolution drop to hold 58-60 fps under the same slowdown. Five transformed DOM elements cost less than forty antialiased canvas lines.
