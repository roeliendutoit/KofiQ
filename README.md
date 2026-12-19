# KofiQ @ the Honeyball – website

Static site (plain HTML + CSS + small inline scripts). No build step.

- Pages: index, coffee-shop, stay, functions, contact, privacy, 404
- Styles: `assets/Base.*.css`; fonts and responsive WebP images in `assets/`
- Preview locally: `npx serve .` or `python -m http.server`, then open http://localhost:3000 / :8000
- Note: pages carry a CSP meta tag with sha256 hashes of the inline scripts. If you edit an inline script, update its hash (or move it to an external .js file).
