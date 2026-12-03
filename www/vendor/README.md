# Vendored libraries

Shipped with the app so it opens without a CDN, including inside the Android build.

| File | Source | License |
| --- | --- | --- |
| `leaflet.js`, `leaflet.css`, `images/` | Leaflet 1.9.4. The JS is bundled from the tagged `src/` with `bun build --format=iife` and exposes `window.L`. | BSD-2-Clause, `licenses/leaflet.txt` |
| `jspdf.umd.min.js` | jsPDF 2.5.1 `dist/` | MIT, `licenses/jspdf.txt` |
| `pdf-fonts.js` | Jost 400/600 and Cormorant Garamond Italic 600 as static instances, subset to Latin and Turkish, base64 for jsPDF | SIL OFL 1.1, `../fonts/OFL-*.txt` |
| `../js/world-shapes.js` | Country outlines from johan/world.geo.json (Natural Earth), see `tools/worldmap.py` | Public domain, `licenses/world-geo-json.txt` |
