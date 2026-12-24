# Design: Inteleq Synergy Consulting website

The locked system. Every Hallmark run reads this first and every page shares it. Only the owner changes it.

## System
- Genre: editorial
- Theme: custom (vibe: "measured, expert, Malaysian professional firm")
- Brand source: ISC logo files (2026). Navy #0e2b4b, gold tagline, interlocking diamond mark, logo grey #969694 (mark only, never text).
- Content source: ISC-Company-Profile.pdf (2026). Four core principles.

## Tokens
`css/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: #fcfbf8;  --color-paper-2: #f6f4ef;  --color-paper-3: #ebe6dc;
  --color-ink: #1b2430;  --color-ink-2: #3c4a5a;  --color-muted: #5f6b78;  --color-rule: #d9d4ca;
  --color-brand: #0e2b4b;  --color-brand-ink: #fcfbf8;
  --color-accent: #a38b5f;  --color-focus: #0e2b4b;
  --font-display: "Source Serif 4", Georgia, serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 4px;  --radius-pill: 4px;  --rule-hair: 1px;  --shadow-card: none;
}
```
- Navy is the primary action and the brand surface. White text on navy.
- Gold is for rules, the diamond mark and small accents only. Never body text, button text or text on white: it lacks contrast.
- Fonts are self-hosted with fontpool. No Google Fonts link at runtime.

## Controls
- Primary: navy fill, white text, 4px radius, 48px tall
- Secondary: navy 1px outline, navy text, same radius and height

## Motion
- Character: calm. One reveal at most. Under reduced motion everything ends at once.

## Content rules
- Facts only from the owner or the isc-company skill. No invented clients, logos, figures or testimonials.
- Text is sentence case on the web, the tagline included. No tracked capitals.
- HRD Corp claimable only for courses whose approval is on file.

## Exports
`css/tokens.css` in this project.
