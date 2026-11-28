# Reference 05: Technical SEO, Structured Data & Core Web Vitals

A cinematic website that cannot be indexed by search engines or stalls on cellular connections is a failed engineering deliverable.

## 1. Document Head & Metadata Checklist
Every HTML page must include:
* `<!DOCTYPE html>` and `<html lang="en">` (or appropriate locale).
* `<meta charset="utf-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1">`.
* `<title>` under 60 characters with primary entity + value proposition.
* `<meta name="description">` between 135 and 160 characters written in crisp human prose.
* `<link rel="canonical" href="...">`.
* Complete OpenGraph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`) and `<meta name="twitter:card" content="summary_large_image">`.

## 2. Embedded JSON-LD Structured Data
Inject clean, valid JSON-LD in `<head>` matching the site's real-world entity:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Example Studio",
  "description": "Architectural brand systems and custom web engineering.",
  "url": "https://example.com",
  "areaServed": "United States"
}
</script>
```

## 3. Zero-Hotlink Asset Pipeline
* **Self-Hosted Fonts:** Download `.woff2` font files into `./assets/fonts/` and declare `@font-face` with `font-display: swap`. Never link to `fonts.googleapis.com` in production builds if offline resilience and zero third-party tracking are desired.
* **Zero External Image CDNs:** Every image, texture, and icon must live inside the project repository (`./assets/`).
* **Zero Layout Shift (`CLS = 0`):** Every `<img>` and standalone `<svg>` must explicitly declare `width` and `height` attributes.
