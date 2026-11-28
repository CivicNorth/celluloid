#!/usr/bin/env node
/**
 * Civic North — Multi-Viewport Cinematic & Responsive Visual QA Gate
 * Audits Desktop (1440x900) and Mobile (390x844) across 0%, 25%, 50%, 75%, 100% scroll depths.
 * Usage: node scripts/verify-cinema.mjs <url>
 */

import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const targetUrl = process.argv[2] || "http://localhost:4321";
const outDir = path.resolve("./qa-screenshots");
fs.mkdirSync(outDir, { recursive: true });

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, isMobile: false },
  { name: "mobile", width: 390, height: 844, isMobile: true }
];

const SCROLL_DEPTHS = [0, 0.25, 0.5, 0.75, 1.0];

async function run() {
  const browser = await chromium.launch();
  let failures = 0;

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.isMobile ? 2 : 1,
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile
    });

    const page = await context.newPage();
    const runtimeErrors = [];
    page.on("pageerror", (err) => runtimeErrors.push(err.message));

    console.log(`\n[VIEWPORT] Auditing ${vp.name} (${vp.width}x${vp.height}) -> ${targetUrl}`);
    await page.goto(targetUrl, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);

    const diagnostics = await page.evaluate((isMobile) => {
      const docWidth = document.documentElement.scrollWidth;
      const winWidth = window.innerWidth;
      const horizontalOverflow = docWidth > winWidth + 1;

      const bodyFontSize = parseFloat(getComputedStyle(document.body).fontSize || "16");

      const smallTargets = [];
      if (isMobile) {
        const interactives = document.querySelectorAll("a, button, input, select, textarea, [role='button']");
        for (const el of interactives) {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          if (style.display === "none" || style.visibility === "hidden" || rect.width === 0 || rect.height === 0) {
            continue;
          }
          if (el.tagName === "A" && el.closest("p")) continue;

          if (rect.width < 44 || rect.height < 44) {
            smallTargets.push({
              tag: el.tagName.toLowerCase(),
              text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30),
              w: Math.round(rect.width),
              h: Math.round(rect.height)
            });
          }
        }
      }

      return {
        docWidth,
        winWidth,
        horizontalOverflow,
        bodyFontSize,
        smallTargets
      };
    }, vp.isMobile);

    if (diagnostics.horizontalOverflow) {
      console.error(`[FAIL] (${vp.name}) Horizontal overflow detected: scrollWidth=${diagnostics.docWidth}px > innerWidth=${diagnostics.winWidth}px`);
      failures++;
    }

    if (vp.isMobile && diagnostics.bodyFontSize < 16) {
      console.error(`[FAIL] (mobile) Body font size is ${diagnostics.bodyFontSize}px (must be >= 16px for mobile readability).`);
      failures++;
    }

    if (vp.isMobile && diagnostics.smallTargets.length > 0) {
      console.warn(`[WARN] (mobile) ${diagnostics.smallTargets.length} interactive controls are smaller than 44x44px:`, diagnostics.smallTargets.slice(0, 5));
    }

    if (runtimeErrors.length > 0) {
      console.error(`[FAIL] (${vp.name}) Runtime JS errors:`, runtimeErrors);
      failures++;
    }

    const totalScrollable = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - window.innerHeight));

    for (const depth of SCROLL_DEPTHS) {
      const y = Math.round(totalScrollable * depth);
      await page.evaluate((scrollY) => window.scrollTo({ top: scrollY, behavior: "instant" }), y);
      await page.waitForTimeout(250);
      const pct = Math.round(depth * 100);
      const shotPath = path.join(outDir, `${vp.name}-${pct}pct.png`);
      await page.screenshot({ path: shotPath });
      console.log(`  [OK] Captured ${shotPath}`);
    }

    await context.close();
  }

  await browser.close();

  if (failures > 0) {
    console.error(`\nVisual QA Gate FAILED with ${failures} critical layout/runtime error(s).`);
    process.exit(1);
  }
  console.log("\nVisual QA Gate PASSED across Desktop and Mobile.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
