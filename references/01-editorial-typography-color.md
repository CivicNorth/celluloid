# Reference 01: Editorial Typography, Color & Surface Physics

## 1. Fluid Type Scale (Desktop to Mobile)
Never write static pixel breakpoints for headings. Define a continuous fluid scale using `clamp()` so desktop headlines feel monumental while mobile headlines never clip or orphan single letters:

```css
:root {
  --font-display: "Instrument Serif", "Newsreader", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  --text-xs: clamp(0.75rem, 0.72rem + 0.15vw, 0.8125rem);
  --text-sm: clamp(0.875rem, 0.84rem + 0.18vw, 0.95rem);
  --text-base: clamp(1rem, 0.96rem + 0.22vw, 1.125rem);
  --text-lg: clamp(1.18rem, 1.08rem + 0.48vw, 1.45rem);
  --text-xl: clamp(1.5rem, 1.25rem + 1.2vw, 2.25rem);
  --text-2xl: clamp(2.1rem, 1.6rem + 2.4vw, 3.6rem);
  --text-hero: clamp(2.75rem, 1.9rem + 4.2vw, 5.75rem);
}
```

### Typographic Craft Rules
* **Tight Display Tracking:** Set `letter-spacing: -0.03em` and `line-height: 0.98` on `--text-hero` and `--text-2xl`.
* **Optical Measure:** Constrain body paragraphs to `max-width: 62ch` so desktop reading lines never exceed 75 characters.
* **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` on statistics, index numbers (`01`, `02`, `03`), dates, and pricing tables.

---

## 2. Curated Archetype Palettes (Zero AI Purple/Blue Defaults)

Select or adapt one of these calibrated surface systems based on the client's domain:

### A. Archival Paper & Iron Ink (Editorial, Civic, Legal, Publishing)
* `--bg-primary`: `#F4F1EA` (Warm unbleached rag paper)
* `--bg-elevated`: `#EBE6DC` (Pressed cotton card surface)
* `--ink-primary`: `#161615` (Deep carbon ink)
* `--ink-muted`: `#57554E` (Weathered graphite)
* `--accent-signal`: `#B83A2D` (Vermilion stamp red)
* `--rule-hairline`: `rgba(22, 22, 21, 0.14)`

### B. Obsidian Gallery & Warm Alabaster (Architecture, Film, Luxury Studio)
* `--bg-primary`: `#0E0E0D` (Matte gallery charcoal)
* `--bg-elevated`: `#171715` (Anodized dark slate)
* `--ink-primary`: `#F2EFE9` (Warm alabaster)
* `--ink-muted`: `#9B978E` (Muted limestone)
* `--accent-signal`: `#D4A359` (Brushed brass)
* `--rule-hairline`: `rgba(242, 239, 233, 0.12)`

### C. Coastal Slate & Sage Brass (Hospitality, Craft Goods, Real Estate)
* `--bg-primary`: `#F7F8F6` (Limestone mist)
* `--bg-elevated`: `#ECEFE9` (Soft mineral surface)
* `--ink-primary`: `#18221E` (Deep evergreen slate)
* `--ink-muted`: `#52605A` (Muted lichen)
* `--accent-signal`: `#2B5B4E` (Heritage pine)
* `--rule-hairline`: `rgba(24, 34, 30, 0.13)`

---

## 3. Tactile Surface Physics
To eliminate the flat, plastic look of AI-generated layouts:
1. **Hairline Structural Rules:** Use `1px solid var(--rule-hairline)` architectural borders instead of heavy `box-shadow` blobs.
2. **Subtle Paper/Film Grain:** Overlay a fixed, `pointer-events: none` inline SVG noise layer at `opacity: 0.025` so large solid surfaces feel printed rather than backlit.
