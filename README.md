# ISC website

Static site for Inteleq Synergy Consulting, served by GitHub Pages. htmx loads
`partials/nav.html` and `partials/footer.html` into each page.

## Preview locally
htmx includes need HTTP, not `file://`:
```
python3 -m http.server 8000
```
Then open http://localhost:8000

## Deploy
Settings > Pages > Deploy from a branch > `main` / root. The owner merges and deploys.

## Open items
- MISSING: real form endpoint. Replace `YOUR_FORM_ID` in `contact.html`, then confirm a test message reaches info@inteleqsynergy.com.
- MISSING: ISC logo, favicon and social preview image (the header uses a CSS diamond mark).
- MISSING: approved privacy notice wording (`privacy.html` is a draft).
- htmx is loaded from unpkg at a pinned version (2.0.4).
