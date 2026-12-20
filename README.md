# Celluloid

**By [Civic North](https://civicnorthma.com)** | Open-Source Agent Skill & Verification Harness (MIT License)

`celluloid` is a clean-room AI coding skill and automated quality-assurance pipeline designed for Claude Code, Cursor, Windsurf, and Gemini CLI. It directs AI agents to architect bespoke, publication-grade websites with tactile scroll choreography, high-craft vector/canvas graphics, technical SEO, and strict desktop/mobile responsiveness—while programmatically blocking every telltale sign of "AI slop."

---

## Why This Exists

Most AI-generated websites fail in one of two ways:
1. **The Generic SaaS Template Trap:** Centered hero text, purple-indigo gradients, three symmetric cards with generic icons, em-dash-heavy filler copy ("delve", "elevate", "seamless tapestry"), and broken mobile viewports.
2. **The Bloated Scroll-Jacking Trap:** Heavy third-party JavaScript libraries, unoptimized CDN videos, and fragile external asset links that tank mobile Core Web Vitals and break six months after handoff.

**Celluloid solves both.** It pairs an architectural design specification (`SKILL.md` + modular craft guides) with a zero-dependency Node.js/Playwright verification suite that inspects your site's DOM, CSS, copy, JSON-LD schema, and visual rendering across **Desktop (`1440×900`)**, **Tablet (`768×1024`)**, and **Mobile (`390×844`)** at five scroll depths before sign-off.

---

## Core Capabilities

* **100% Clean-Room & MIT Licensed:** Zero copyrighted starter templates, zero paid MCP paywalls, and zero external CDN dependencies. Everything is self-contained and commercially unrestricted.
* **Native 60fps Scroll Choreography:** Uses hardware-accelerated CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()`), `clip-path` reveals, sticky editorial stage pinning, and lightweight `IntersectionObserver` triggers with full `prefers-reduced-motion` parity.
* **Bespoke Visual & Graphic Direction:** Replaces stock clipart with custom geometric SVG line-art, procedural `<canvas>` grain/mesh fields, duotone editorial photography treatments, and kinetic display typography.
* **Anti-AI-Slop Static Linter (`npm run audit:slop`):** Automatically fails builds containing banned AI clichés, spaced em dashes, hotlinked third-party assets, missing semantic landmarks, or unoptimized font loads.
* **Multi-Viewport Visual & Layout Gate (`npm run audit:cinema`):** Renders the live build in headless Chromium across Desktop (`1440×900`) and Mobile (`390×844`) at `0%`, `25%`, `50%`, `75%`, and `100%` scroll depth—catching horizontal overflow, overlapping text, tiny tap targets (`<44px`), and broken sticky sections.
* **Search & Institutional Discovery Ready:** Enforces semantic HTML5 structure, complete OpenGraph/Twitter metadata, `Organization` / `Service` / `FAQPage` JSON-LD schema, and sub-second First Contentful Paint.

---

## Quick Start

### 1. Install into Your Agent Workspace
Copy `SKILL.md` and the `references/` and `scripts/` directories into your project or global agent skills folder:

```bash
# Project-local installation (Claude Code / Cursor / Gemini CLI)
mkdir -p .claude/skills/celluloid
cp -r SKILL.md references scripts .claude/skills/celluloid/
```

### 2. Run the Automated QA Gate on Any Build
Install Playwright once if you want automated multi-viewport visual verification:

```bash
npm install
npx playwright install chromium

# Audit HTML/CSS/copy for AI slop, SEO gaps, and hotlinked assets
npm run audit:slop -- ./dist

# Capture desktop & mobile scroll-depth screenshots + layout assertions
npm run audit:cinema -- http://localhost:4321
```

---

## Repository Architecture

```text
celluloid/
├── .gitignore                            # Ignores node_modules, QA screenshots, build caches, OS files
├── SKILL.md                              # Primary agent instruction contract & workflow
├── LICENSE                               # Pure MIT License
├── package.json                          # Verification scripts & Playwright runner
├── README.md                             # Documentation & architecture overview
├── references/
│   ├── 01-editorial-typography-color.md  # Fluid type scales, bespoke palettes, surface craft
│   ├── 02-scroll-choreography.md         # CSS scroll-driven motion, sticky stages, mobile tuning
│   ├── 03-graphics-and-svg-craft.md      # Custom inline SVG systems, procedural canvas, media
│   ├── 04-anti-ai-slop-manifesto.md      # Banned tropes, copy standards, layout asymmetry
│   └── 05-technical-seo-and-vitals.md    # JSON-LD schemas, Core Web Vitals, local-first assets
├── scripts/
│   ├── audit-anti-slop.mjs               # Static DOM/CSS/copy/SEO/asset linter
│   └── verify-cinema.mjs                 # Desktop + Mobile 5-checkpoint visual & layout auditor
└── starter/
    ├── index.html                        # Pags Plumbing and Heating company landing page
    ├── plumbing.html                     # Hampstead-area plumbing service page
    ├── heating.html                      # Hampstead-area heating service page
    ├── cinema.css                        # Shared responsive brand system and layout
    └── assets/                           # Brand emblem and self-hosted social preview artwork
```

The starter pages use `YOUR-DOMAIN.com` in canonical URLs, social metadata, and structured data. Replace it with the live domain before launch.

---

## License

Released under the **MIT License** by [Civic North](https://civicnorthma.com). Build freely for personal, open-source, or commercial client deliverables.
