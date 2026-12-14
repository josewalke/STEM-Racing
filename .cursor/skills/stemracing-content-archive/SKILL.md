---
name: stemracing-content-archive
description: Use the local research/ archive of stemracing.es (texts, HTML, images, inventory) when migrating content, rebuilding pages, matching brand assets, or answering what the old site said. Prefer this over re-scraping the live site.
---

# STEM Racing content archive

Local capture of https://stemracing.es/ for the website reboot.

## When to use

- Rebuild or rewrite a page that existed on the old site
- Need exact copy, structure, or downloads from the current WordPress site
- Find logos, partner images, press assets, PDFs, ZIPs
- Map old URLs → new routes

## Where to look (in order)

1. `research/INVENTARIO.md` — site map, page list, media counts
2. `research/CONTENIDO-PRINCIPAL.md` — consolidated main-page text
3. `research/pages/<slug>.md` — clean text for one page
4. `research/pages/<slug>.html` — WordPress content HTML
5. `research/pages/<slug>.live.md` + `research/pages/live-html/<slug>.html` — full rendered page (nav/footer)
6. `research/images/` — media library (uploads by year/month)
7. `research/images-manifest.json` — URL → local path for every media item
8. `research/pages-inventory.json` — machine-readable page index

## Main slugs

`home`, `stemracingspain`, `eldesafiostemracing`, `descargas`, `inscribete`, `material`, `calendario`, `software`, `centrosdefabricacion`, `embajadores`, `partners`, `media`, `prensa`, `madcupacademy`, `contacto`, plus legales (`avisolegal`, `politicadeprivacidad`, `politicadecookies`).

## Rules

- Prefer the archive over live scraping unless the user asks to refresh it.
- Preserve factual competition content; rewrite for UX/brand in the new site, don’t invent rules/categories.
- When moving images into `frontend/`, copy from `research/images/` and note the source path.
- Residual WooCommerce pages (`tienda`, `pago`, `panel-de-clientes`) are empty stubs — ignore unless asked.
