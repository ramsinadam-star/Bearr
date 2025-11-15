# BearrSubstation.com

Multi-file, mobile‑friendly site scaffold with shared header/footer, dark/light theme (bear toggle), and starter calculators.

## Edit Points
- **/partials/header.html** and **/partials/footer.html** are injected on every page by `/js/site.js`.
- Global styles live in `/styles.css`. Update `--accent` to tweak the cyan.
- Add calculators as new cards/pages. Append to `window.BEARR_INDEX` in `/js/site.js` to include in search.
- Electrical calculators in `/js/calculators/`.
- Images in `/assets/`.

## Local preview
Serve the folder with any static server (to allow `fetch()` for partials), e.g.:
```bash
python3 -m http.server 3000
# then open http://localhost:3000/index.html
```

## Disclaimers
These tools are simplified and based on common U.S. design practice; verify against the latest NEC/NESC and project specs.