# 3D product sites

Read this when the product is a physical object people would want to turn over in their hands: a watch, a shoe, a speaker, a bike part, a bottle, a chair.

## When 3D earns its place
- The object's shape, materials or insides are the selling point, and a photo cannot show them (thickness, layers, a mechanism, how it comes apart).
- The 3D does one job tied to the product story. For a watch "built to be opened", the page takes it apart. A model that only spins on a pedestal is a turntable, not a story.
- If the brief is "make it feel premium" and nothing about the object needs a third dimension, use great photography instead.

## Getting a model, legally
1. **Model it in code** (three.js primitives, `LatheGeometry` for anything turned, `ExtrudeGeometry` for flat parts, `InstancedMesh` for repeated marks). Best for fictional products and anything round or machined. No licence question, tiny download, and every part is already a separate object you can animate.
2. **The client's own CAD or glTF.** Ask for it first on a real product. Convert to glTF, run it through `gltf-transform` (draco or meshopt, texture resize to webp), keep parts as separate nodes.
3. **Free models** only with a licence that allows commercial use (CC0, or CC-BY with credit on the page). Record the source URL and licence in DIRECTION.md. Never use a model of a real branded product for a different brand.
- Lighting: `RoomEnvironment` + `PMREMGenerator` ships with three.js (MIT), so no HDR file to license. Add one key light for a crisp highlight.

## Art direction
- Shoot it like a product photographer: one hero angle (three-quarter, about 10:10 on a watch), a profile that shows thickness, one close-up of the best detail. Decide these poses before writing code.
- Keep the page's palette in the materials. Neutral metals and the one signal colour only where it exists on the object.
- The type and the object share the frame: put the wordmark behind the object, not in a column beside it (the template look).
- Exploded views read as engineering drawings: parts on one axis, labels on a baseline with leaders, numbered. Labels in the DOM, positioned by projecting 3D anchor points after each render.
- Let something keep real time or real behaviour (hands on local time, gears turning while visible). It makes the object feel alive without ambient decoration.

## Motion (with GSAP, see motion-weight.md)
- Tween a plain state object (rotation, zoom, per-part offsets, dusk) with one scrubbed, pinned timeline; the scene reads the state. Never tween three.js objects from many places.
- Move the image, not the model, to shift composition: `camera.setViewOffset`. Fit the camera from a fixed world size so the framing is the same at every viewport.
- Weight: parts lift a hair before leaving, travel on power3, land on `back.out(1.5)`, heaviest first on the way back.

## Performance budget
- 53 draw calls, 18k triangles, about 0.7 ms of main-thread JS per render. Stay under roughly 100 calls and 100k triangles for a hero object.
- Render on demand: only when the state changed, or when something is animating on its own. A mechanical seconds hand beats 8 times a second, so an idle page renders 8 frames a second, not 60.
- Stop rendering when the canvas is off screen (IntersectionObserver).
- DPR cap 1.75 desktop, 1.5 phone, automatic drop to 1x when frames run past 22 ms.
- No shadow maps: a painted radial shadow on a plane is softer and nearly free.
- Load three.js with a dynamic `import()` after the page is idle, and keep anything the timeline needs (the state object) in a separate module, or the bundler pulls three.js into the main chunk.
- Measure on real hardware. Headless Chromium has no GPU, so it rasterises WebGL on the CPU (SwiftShader) and reports 15-25 fps for a scene a laptop GPU draws at 60. Use it for layout screenshots; take frame numbers from a real browser (`?fps` meter, or Playwright driving the installed Edge or Chrome).

## Fallbacks (all required)
- **Poster first:** render the hero pose to a transparent webp with the scene itself (a `?render=hero` mode and a headless screenshot), sized and placed exactly where the canvas draws the model, then crossfade when the first frame is ready. About 50 KB.
- **Reduced motion or no WebGL:** keep the poster, show the story captions as a plain list, no pin.
- **Phone:** same story, closer framing, captions in the bottom third, labels show numbers only, solid plate behind the hero text where the object crosses it.
