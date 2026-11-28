#!/usr/bin/env node
/**
 * Civic North — Anti-AI-Slop, SEO & Asset Hygiene Static Auditor
 * Usage: node scripts/audit-anti-slop.mjs [target-directory]
 */

import fs from "node:fs";
import path from "node:path";

const targetDir = path.resolve(process.argv[2] || "./starter");

const BANNED_TERMS = [
  /\bdelv(e|ing|ed)\b/i,
  /\btapestry\b/i,
  /\btestament\b/i,
  /\belevat(e|ing|ed)\b/i,
  /\bunlock(ing|ed)?\b/i,
  /\bunleash(ing|ed)?\b/i,
  /\bseamless(ly)?\b/i,
  /\bgame[- ]chang(er|ing)\b/i,
  /\bcutting[- ]edge\b/i,
  /\bstate[- ]of[- ]the[- ]art\b/i,
  /\brealm\b/i,
  /\bembark(ing|ed)?\b/i,
  /\bbeacon\b/i,
  /\bsymphony\b/i,
  /\bholistic(ally)?\b/i,
  /\bsynergy\b/i,
  /\bempower(ing|ed)?\b/i,
  /\brevolutioniz(e|ing|ed)\b/i,
  /\btransformative\b/i,
  /in today['’]s fast[- ]paced/i,
  /in the ever[- ]evolving/i
];

const HOTLINK_PATTERNS = [
  /https?:\/\/images\.unsplash\.com/i,
  /https?:\/\/source\.unsplash\.com/i,
  /https?:\/\/cdn\.tailwindcss\.com/i,
  /https?:\/\/unpkg\.com/i,
  /https?:\/\/cdnjs\.cloudflare\.com/i
];

function walkFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else if (/\.(html|htm|css|js|mjs|astro|tsx|jsx)$/i.test(entry.name)) acc.push(full);
  }
  return acc;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const files = walkFiles(targetDir);
if (files.length === 0) {
  console.error(`[ERROR] No source files found in ${targetDir}`);
  process.exit(1);
}

let errors = 0;
let warnings = 0;

function fail(file, msg) {
  console.error(`[FAIL] ${path.relative(process.cwd(), file)}: ${msg}`);
  errors++;
}

function warn(file, msg) {
  console.warn(`[WARN] ${path.relative(process.cwd(), file)}: ${msg}`);
  warnings++;
}

for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  const isHtml = /\.html?$/i.test(file);

  for (const pattern of HOTLINK_PATTERNS) {
    if (pattern.test(raw)) {
      fail(file, `Hotlinked external CDN detected (${pattern}). Self-host all assets locally.`);
    }
  }

  const textToCheck = isHtml ? stripTags(raw) : raw;

  if (textToCheck.includes("—") || /\s–\s/.test(textToCheck)) {
    fail(file, "Em dash (—) or spaced en dash ( – ) detected. Rewrite using periods, commas, or colons.");
  }

  for (const term of BANNED_TERMS) {
    const match = textToCheck.match(term);
    if (match) {
      fail(file, `Banned AI cliché detected: "${match[0]}". Replace with concrete, specific prose.`);
    }
  }

  if (isHtml) {
    if (!/<meta\s+name=["']viewport["']/i.test(raw)) {
      fail(file, "Missing responsive <meta name='viewport'> tag.");
    }
    if (!/<title>[^<]+<\/title>/i.test(raw)) {
      fail(file, "Missing or empty <title> tag.");
    }
    if (!/<meta\s+name=["']description["']\s+content=["'][^"']{40,}["']/i.test(raw)) {
      fail(file, "Missing or overly short <meta name='description'>.");
    }
    if (!/<script\s+type=["']application\/ld\+json["']>/i.test(raw)) {
      fail(file, "Missing embedded JSON-LD structured data (<script type='application/ld+json'>).");
    }

    const h1Matches = raw.match(/<h1\b/gi) || [];
    if (h1Matches.length !== 1) {
      fail(file, `Expected exactly one <h1> per page, found ${h1Matches.length}.`);
    }

    if (!/<main\b/i.test(raw)) {
      fail(file, "Missing semantic <main> landmark.");
    }

    const imgTags = raw.match(/<img\b[^>]*>/gi) || [];
    for (const img of imgTags) {
      if (!/\balt=/i.test(img)) {
        fail(file, `<img> missing alt attribute: ${img.slice(0, 80)}`);
      }
      if (!/\bwidth=/i.test(img) || !/\bheight=/i.test(img)) {
        warn(file, `<img> missing explicit width/height attributes (CLS risk): ${img.slice(0, 80)}`);
      }
    }
  }
}

console.log(`\nAudit Complete: ${files.length} files scanned | ${errors} errors | ${warnings} warnings`);
if (errors > 0) {
  process.exit(1);
}
