# Final fix pass (mandatory, last step of every build)

Finished sites often keep small bugs: text that overlaps an element, a near-miss alignment. A site is not done until this pass finds nothing.

## 1. Check every screen at five widths, at rest and mid-motion

Widths 1440, 1280, 1024, 768, 390. For each, scroll the whole page in steps of half a viewport, waiting for scrubbed timelines to settle, and also capture **mid-handover** frames (25%, 50% and 75% through each pinned section). Overlaps often appear only mid-motion or at 1024.

## 2. Run the overlap and alignment script in the page

Paste into the browser console (or `page.evaluate` in a script) at each step. It lists text that collides with other visible elements, text cut by the viewport or its container, and siblings that are almost-but-not-quite aligned.

```js
(() => {
  const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== "hidden" && +s.opacity > 0.05 && r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight; };
  const texts = [...document.querySelectorAll("h1,h2,h3,h4,p,li,a,button,span,label")].filter((el) => vis(el) && el.childElementCount === 0 && el.textContent.trim().length > 1);
  const things = [...document.querySelectorAll("img,video,canvas,svg,picture,[class*=card],[class*=media],button,a")].filter(vis);
  const hit = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
  const area = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const out = [];
  for (const t of texts) {
    const r = t.getBoundingClientRect();
    if (r.left < 0 || r.right > innerWidth + 1) out.push(["off-screen", t.textContent.trim().slice(0, 40)]);
    if (t.scrollWidth > t.clientWidth + 1 && getComputedStyle(t).overflow !== "visible") out.push(["clipped", t.textContent.trim().slice(0, 40)]);
    for (const o of things) {
      if (o === t || o.contains(t) || t.contains(o)) continue;
      const q = o.getBoundingClientRect();
      if (hit(r, q) && area(r, q) > 0.08 * r.width * r.height) out.push(["text over element", t.textContent.trim().slice(0, 40), o.tagName + "." + String(o.className).slice(0, 30)]);
    }
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i].getBoundingClientRect(), b = texts[j].getBoundingClientRect();
    if (!texts[i].contains(texts[j]) && !texts[j].contains(texts[i]) && hit(a, b) && area(a, b) > 4) out.push(["text over text", texts[i].textContent.trim().slice(0, 30), texts[j].textContent.trim().slice(0, 30)]);
  }
  const kids = [...document.querySelectorAll("section *")].filter(vis);
  for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
    if (kids[i].parentElement !== kids[j].parentElement) continue;
    const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect();
    const dl = Math.abs(a.left - b.left), dt = Math.abs(a.top - b.top);
    if ((dl > 0.5 && dl < 4) || (dt > 0.5 && dt < 4)) out.push(["near-miss alignment", String(kids[i].className).slice(0, 30), Math.round(dl) + "px / " + Math.round(dt) + "px"]);
  }
  console.table(out);
  return out.length;
})();
```

Text that sits over an image or video on purpose (a hero headline over a film) is fine when the direction says so and the contrast holds; everything else gets fixed.

## 3. Look at it, then fix

Screenshot each step and look for what a script misses: a heading touching the nav, a pinned section leaving a gap or a jump when it unpins, an element popping in late, a handover ending one frame off its final layout, a footer link under a fixed element, a caption under a moving object, uneven gaps between sections, a horizontal scrollbar at 390px.

Fix each one at the cause (layout, `z-index`, the timeline's end state, `ScrollTrigger.refresh()` after fonts and images), not with a one-off nudge. Then run the whole pass again. Stop only when the script returns 0 unintended rows at every width and the screenshots are clean.

## 4. Motion check in the same pass

- Every section has an element move (not only text) and every break has a handover (`transitions.md`).
- Fast moves carry motion blur and it clears to 0 at rest.
- No jank: 55-60fps on the heaviest handover (rule 11); no layout shift when a pin starts or ends.
- Reduced motion: the page still reads, nothing is stuck at opacity 0.
