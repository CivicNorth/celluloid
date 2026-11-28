# Reference 02: Native 60fps Scroll Choreography & Mobile Adaptation

## 1. Philosophy: Choreography Over Gimmicks
Cinematic scroll architecture guides the reader's eye through a deliberate narrative sequence. Every motion must clarify hierarchy, reveal visual craftsmanship, or connect two ideas—never hijack the scrollbar or block user input.

## 2. CSS Scroll-Driven Animations (Zero JS Overhead)
Use modern CSS `animation-timeline: view()` for viewport-linked reveals, paired with clean fallbacks for older browsers:

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .cinema-reveal {
      animation: editorial-rise linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 32%;
    }

    .cinema-wipe {
      animation: curtain-unveil linear both;
      animation-timeline: view();
      animation-range: entry 5% cover 40%;
    }
  }
}

@keyframes editorial-rise {
  from {
    opacity: 0;
    transform: translate3d(0, 28px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes curtain-unveil {
  from {
    clip-path: inset(12% 0 12% 0);
    transform: scale(1.04);
  }
  to {
    clip-path: inset(0 0 0 0);
    transform: scale(1);
  }
}
```

## 3. Sticky Split-Stage Pattern (Desktop vs. Mobile)
On desktop (`min-width: 960px`), pin a narrative headline or interactive SVG/canvas graphic on the left (`position: sticky; top: 6rem`) while numbered editorial chapters scroll past on the right.

**Critical Mobile Rule (`max-width: 959px`):**
Disable `position: sticky` on split-stage containers on mobile! Sticky sidebars on narrow viewports eat 40% of vertical screen real estate and obscure body copy. Instead, stack the visual header cleanly above the chapters on mobile.

```css
.split-stage {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 4vw, 4.5rem);
}

@media (min-width: 960px) {
  .split-stage {
    grid-template-columns: 5fr 7fr;
    align-items: start;
  }
  .split-stage__pinned {
    position: sticky;
    top: 6rem;
  }
}
```

## 4. Scroll-Linked SVG Path Drawing
For architectural schematics, route maps, or signature dividers, compute `pathLength="1"` on inline `<path>` elements and animate `stroke-dashoffset` from `1` to `0` as the section enters the viewport.
