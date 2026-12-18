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
- MISSING: Formbricks survey link. Replace `SURVEY_ID` in the `contact.html` iframe, then confirm a test response notifies info@inteleqsynergy.com.
- Logo, favicon and social preview image are in `assets/`. `og:image` and `og:url` use the project Pages URL; change them when the custom domain goes live.
- MISSING: approved privacy notice wording (`privacy.html` is a draft).
- htmx is loaded from unpkg at a pinned version (2.0.4).
