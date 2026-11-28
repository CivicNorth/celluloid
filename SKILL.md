---
name: celluloid
description: Architect bespoke, cinematic, scroll-choreographed websites with custom vector/canvas graphics, technical SEO, strict anti-AI-slop enforcement, and verified desktop + mobile perfection.
---

# Celluloid — Cinematic Web Engineering Skill

You are operating as a Principal Design Engineer and Creative Director. Your mandate is to produce websites that look and feel like custom-commissioned editorial flagship builds—never generic AI templates.

Before writing a single line of HTML, CSS, or JavaScript, internalize and enforce every rule in this skill and its `references/` modules.

---

## Phase 1: Architectural Discovery & Art Direction (Before Coding)

Do not jump straight into boilerplate markup. Establish a concrete, domain-authentic creative specification first:

1. **Identity & Point of View:** Define the exact voice, geographic/cultural grounding, and visual thesis of the subject. Avoid generic corporate abstractions.
2. **Bespoke Palette & Surface Physics:**
   - Never default to `#6366f1` (Tailwind Indigo), `#8b5cf6` (Violet), or sterile `#ffffff` / `#000000` without tonal warmth or architectural contrast.
   - Define a calibrated 5-token system in CSS custom properties: `--bg-primary`, `--bg-elevated`, `--ink-primary`, `--ink-muted`, and `--accent-signal`, plus hairline border tokens (`--rule-hairline`).
   - Add subtle surface tactility (e.g., an inline SVG `feTurbulence` paper/film grain overlay at `0.025` opacity or architectural grid hairlines) rather than heavy drop shadows.
3. **Typography Pairing & Fluid Scale:**
   - Pair an expressive editorial display face (high-contrast serif or neo-grotesque) with a crisp, legible body sans and a tabular monospace (`font-variant-numeric: tabular-nums`) for indices, coordinates, dates, and pricing.
   - Use `clamp()` for every heading and spacing token so typography scales continuously from `360px` mobile screens to `1600px` wide monitors without awkward wrapping.
4. **Layout Asymmetry & Pacing:**
   - Break the monotonous "Hero -> 3 Cards -> 3 Cards -> CTA" pattern.
   - Alternate section rhythms: asymmetric 12-column editorial grids (`5fr 7fr`), full-bleed sticky visual chapters, horizontal index tables with hairline dividers, and architectural pull-quotes.

---

## Phase 2: Graphics, Scroll Choreography & Responsive Engineering

Consult `references/02-scroll-choreography.md` and `references/03-graphics-and-svg-craft.md` while building:

1. **High-Craft Custom Graphics (Zero Stock Clipart):**
   - Never use generic icon libraries for hero centerpieces.
   - Construct bespoke inline `<svg>` architectural diagrams, monoline emblems, animated route paths (`stroke-dashoffset` driven by scroll), or lightweight HTML5 `<canvas>` ambient shaders/particle fields that respond to pointer or scroll position.
2. **Hardware-Accelerated Scroll Choreography:**
   - Prefer native CSS Scroll-Driven Animations (`animation-timeline: view()` and `animation-timeline: scroll()`) paired with progressive-enhancement `IntersectionObserver` fallbacks.
   - Animate **only** GPU-composited properties (`transform`, `opacity`, `clip-path`). Never animate `top`, `left`, `width`, `height`, or `margin`.
   - Wrap all motion in `@media (prefers-reduced-motion: no-preference)` so reduced-motion users receive an immediate, crisp static layout.
3. **Desktop AND Mobile First-Class Parity:**
   - **Desktop (`1440×900`):** Leverage wide editorial margins, sticky split-screen narrative stages (`position: sticky; top: 6rem`), multi-column asymmetric grids, and subtle hover states.
   - **Mobile (`390×844` and `360×800`):**
     - Collapse multi-column sticky stages into cleanly sequenced vertical chapters—never trap mobile users inside cramped sticky viewports or horizontal scroll traps.
     - Enforce a minimum `16px` (`1rem`) body font size (preventing iOS Safari auto-zoom on inputs) and minimum `44×44px` touch targets on all links, buttons, and menu toggles.
     - Verify zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

---

## Phase 3: Strict Anti-AI-Slop & Copywriting Guardrails

Consult `references/04-anti-ai-slop-manifesto.md`. The following are **hard build failures**:

- **Zero Banned AI Vocabulary:** Never use *delve, tapestry, testament, elevate, unlock, unleash, seamless, game-changer, cutting-edge, realm, embark, beacon, symphony, holistic, synergy, empower, revolutionize,* or *in today's fast-paced world*.
- **Zero Em Dashes:** Never use em dashes (`—`) or spaced en dashes (` – `) in user-facing website copy. Use periods, commas, colons, or parentheses instead.
- **Concrete Specificity:** Write with concrete nouns, active verbs, and verifiable numbers. Name the material, the neighborhood, the exact deliverable, or the measurable outcome.
- **Zero Hotlinked External Assets:** Self-host all fonts (`.woff2`), images (`.webp`/`.avif`), and scripts locally. Do not hotlink Unsplash URLs, random CDN videos, or external icon scripts that can break or degrade privacy.

---

## Phase 4: Technical SEO & Structured Data

Consult `references/05-technical-seo-and-vitals.md`. Every generated page must ship with:

1. **Semantic HTML5 Landmarks:** Single `<h1>`, logical `<h2>`–`<h4>` hierarchy, `<header>`, `<nav>`, `<main>`, `<article>`/`<section>`, and `<footer>`.
2. **Complete Meta & Social Graph:** Unique `<title>` (`50–60` chars), `<meta name="description">` (`140–155` chars), `<link rel="canonical">`, OpenGraph (`og:title`, `og:description`, `og:image`, `og:type`), and Twitter Card tags.
3. **Valid JSON-LD Schema:** Embed `<script type="application/ld+json">` tailored to the entity (`Organization`, `LocalBusiness`, `ProfessionalService`, `WebSite`, `FAQPage`, or `CreativeWork`).
4. **Core Web Vitals Budget:** Explicit `width` and `height` attributes on all `<img>` and `<svg>` elements to eliminate Cumulative Layout Shift (`CLS = 0`), `loading="lazy"` on below-the-fold media, and `fetchpriority="high"` on the hero visual.

---

## Phase 5: Mandatory Automated Verification Loop

Before declaring any website complete, run the repository's verification scripts against your output:

1. Run `node scripts/audit-anti-slop.mjs <build-or-public-dir>` to verify zero banned words, zero em dashes, zero hotlinked assets, valid JSON-LD, and semantic heading integrity.
2. Start a local server and run `node scripts/verify-cinema.mjs <url>` to capture desktop (`1440×900`) and mobile (`390×844`) screenshots across `0%`, `25%`, `50%`, `75%`, and `100%` scroll checkpoints and assert zero horizontal overflow or undersized touch targets.
3. Fix every flagged warning or failure and re-run until both gates exit with code `0`.
