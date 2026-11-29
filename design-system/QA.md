# TODECORE — QA record

## Environment

- Production preview served at `http://127.0.0.1:3001`
- Chrome (Playwright) at 1440×900, 1024×768, 768×1024, 390×844, 320×568
- Reduced-motion pass at 1440×900
- Mobile menu keyboard pass at 390×844

## Automated

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run lint` | pass |
| `npm run build` | pass |
| Lighthouse — Accessibility | 100 |
| Lighthouse — Best Practices | 100 |
| Lighthouse — SEO | 100 |
| Lighthouse failures | none |
| axe-core — desktop | 0 violations |
| axe-core — mobile | 0 violations |
| axe-core — open mobile menu | 0 violations |

The axe "color-contrast" rule returned incomplete for text over photographs. Those areas
use measured dark scrims (hero, projects, approach, contact). Visual review at 1440 and
390 confirmed legibility.

## Manual interaction checks

- Hero autoplay pauses on hover/focus and has a labelled pause/play control.
- Hero image sequence uses numbered buttons with `aria-pressed`; inactive images are
  removed from the accessibility tree.
- Selected-work gallery pins and moves horizontally on desktop; falls back to a vertical
  archive at ≤899px and under reduced motion.
- The opening Intro appears before the Hero. It shows only the logo and scroll cue,
  then “Real artists” → “in the name” → “of architecture” one line at a time, centered.
  Each line leaves before the next appears; the full quote is never visible at once.
  The site header is mounted only when the Hero approaches. Reduced motion shows the
  complete static intro.
- Approach pins and changes stages on desktop; falls back to a static four-stage sequence.
- Smooth scrolling (Lenis) is disabled under reduced motion.
- Skip link targets `<main tabIndex="-1">`.
- Mobile menu: focus moves to close, Tab stays inside the dialog, Escape closes, focus
  returns to the menu button, and page scroll is locked.
- External links use `target="_blank"` with `rel="noreferrer"`.
- Navigation anchors respect modifier keys (no forced interception).
- No horizontal overflow at any tested viewport.
- No console errors or failed image requests after adding `referrerPolicy="no-referrer"`.

## Vercel Web Interface Guidelines review

Fixed during the pass:

- Image-only links/buttons have accessible names; visible label text is included in names.
- Removed a misleading wordmark `aria-label`; the visible text is now the accessible name.
- Increased mobile menu heading size constraints to prevent "Capabilities" clipping.
- Hid the header contact CTA below 1000px so it cannot collide with the mobile menu.
- Added global `touch-action: manipulation`.
- Added `main:focus` handling for the skip link.
- Added modifier-key handling to anchor interceptors.
- Added safe-area padding to fixed header, contact and mobile overlay.
- No `transition: all`, clickable divs, zoom-blocking viewport tags, or unlabeled controls.

Intentional exceptions:

- `main:focus { outline: none; }` is used because the skip link target is a programmatic
  focus container, not an interactive control. Focus visibility remains on all controls.
- The footer wordmark is `aria-hidden` because it duplicates the brand name already exposed
  by the header and document title.
