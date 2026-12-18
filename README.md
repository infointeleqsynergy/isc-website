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

## Structure
- `css/tokens.css`: colour, type and spacing tokens. Palette source of truth.
- `DESIGN.md`: the locked design system for ISC's site (owner-owned).
- `css/fonts.css` + `fonts/`: self-hosted Source Serif 4, Inter and IBM Plex Mono. No Google Fonts at runtime.
- `css/style.css`: layout and components. Uses tokens only.

## Open items
- Contact form is an embedded Formbricks Cloud survey. MISSING: owner confirmation that a test response notifies info@inteleqsynergy.com.
- Logo, favicon and social preview image are in `assets/`. `og:image` and `og:url` use https://inteleqsynergy.com (CNAME in the repo root).
- MISSING: approved privacy notice wording (`privacy.html` is a draft).
- htmx is loaded from unpkg at a pinned version (2.0.4). Self-host it in `vendor/` before the site depends only on its own domain.
- Logo files use navy `#0e2b4b`; the tokens use `#1e3a5f`. MISSING: owner confirmation of the single brand navy.
- Footer previously said "Kuala Lumpur"; changed to "Malaysia" because the city is not in the company facts. MISSING: official locality.
