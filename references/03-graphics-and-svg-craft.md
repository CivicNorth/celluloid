# Reference 03: Bespoke Graphics, Vector Systems & Canvas Craft

## 1. Eliminating Generic AI Visuals
A website screams "AI-generated" the moment it uses:
* Generic 24px Lucide/Heroicons inside colored rounded squares for every feature.
* Unedited stock photos with plastic studio lighting.
* Heavy third-party Lottie animations that take 2 seconds to parse.

## 2. Custom Inline SVG Architectural Graphics
Every flagship page should include at least one bespoke inline `<svg>` centerpiece or bespoke diagrammatic system crafted specifically for the client's subject:
* **Use `viewBox` and `pathLength="1"`:** Enables crisp vector scaling at any Retina DPI and smooth scroll-driven line drawing.
* **Use Semantic `<title>` and `role="img"` (or `aria-hidden="true"` for pure ornament):** Keeps screen readers clean and boosts image SEO.
* **Geometric Precision:** Combine hairline `stroke-width="1"` construction lines, coordinate tick marks, subtle dot-matrix `<pattern>` fills, and a single `--accent-signal` focal node.

## 3. Lightweight Procedural `<canvas>` Atmosphere
When a hero or interlude calls for organic motion (topographic contours, subtle kinetic grain, or interactive light fields):
* Keep the script under **60 lines of vanilla ES6** with zero external libraries.
* Pause `requestAnimationFrame` automatically via `IntersectionObserver` whenever the canvas scrolls off-screen, and honor `window.matchMedia('(prefers-reduced-motion: reduce)')` by rendering a single high-craft static frame.
* Cap `devicePixelRatio` at `2` (`Math.min(window.devicePixelRatio || 1, 2)`) so mobile GPUs never overheat or drop frames.

## 4. Photography & Media Treatment
When photography is provided:
* Render inside `<picture>` with modern `.avif` / `.webp` sources and explicit `width` and `height`.
* Apply subtle editorial color grading (`contrast(1.04) saturate(0.92)`) and crisp hairline frames rather than blurry drop shadows.
