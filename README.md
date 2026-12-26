# ISC website

Static site for Inteleq Synergy Consulting, served by GitHub Pages. htmx loads
`partials/nav.html` and `partials/footer.html` into each page. Malay pages live
under `ms/` and load `partials/nav-ms.html` and `partials/footer-ms.html`; the
header toggle swaps between the two versions of the same page.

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
- `ms/`: Bahasa Malaysia versions of all five pages (`index`, `services`, `about`,
  `contact`, `privacy`), with `hreflang` alternates on both language versions.
  Malay copy is a first translation and needs a native-speaker review before launch.
- `js/hero-video.js`: picks the desktop or mobile hero loop for the current screen
  width; leaves the poster image in place when `prefers-reduced-motion: reduce` is set.
- `assets/hero-desktop.mp4`, `assets/hero-mobile.mp4` and their `.webp` posters: the
  15-second silent loop behind the home hero text (master files, including silent
  copies of the explainer, are kept in the ISC - Assets shared folder).
- `assets/four-principles-en.mp4` / `-ms.mp4`, matching `.webp` posters and `.vtt`
  caption tracks: the 60-second explainer beside "How the four work together" on the
  home page in each language. It uses `preload="none"`, so it only downloads on play.
  The web copies are compressed (explainer 1280×720, 24 fps) to stay under 2 MB per
  file; the full-resolution originals remain in the ISC - Assets folder.

## Content source
- Page copy is built from `ISC-Company-Profile.pdf` (owner supplied, 2026): four core principles
  (Engineering & Automotive R&D; Quality & Compliance Systems; Education & Leadership Development;
  IT and AI), About, Vision, Mission, the "how the four work together" matrix, the five working steps,
  the training statement and the company details.
- The earlier skill file listed six practices. The owner's PDF replaced them; the four principles now
  match the site.

## Brand
- Navy `#0e2b4b` (owner instruction), gold `#a38b5f` for accents only, logo grey `#969694` for the mark only.
- Logos come from the owner's 2026 SVG files, cleaned of their C2PA metadata: `assets/logo.svg`
  (header), `assets/logo-tagline.svg` (about page and social preview), `assets/logo-mark.svg` and
  `assets/favicon.svg` (mark only).
- Footer locality: "Malaysia" only, per owner instruction.

## Open items
- Contact form is an embedded Formbricks Cloud survey. MISSING: owner confirmation that a test response notifies info@inteleqsynergy.com. The survey's welcome copy is still the Formbricks template default and needs rewriting in the Formbricks dashboard.
- Logo, favicon and social preview image are in `assets/`. `og:image` and `og:url` use https://inteleqsynergy.com (CNAME in the repo root).
- MISSING: approved privacy notice wording (`privacy.html` is a draft).
- htmx is loaded from unpkg at a pinned version (2.0.4). Self-host it in `vendor/` before the site depends only on its own domain.
