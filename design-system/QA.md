# TODECORE — QA record

> **Immersive home (branch `immersive-home`, not live yet):** production preview at
> `http://localhost:3001` (normal `npm run build` + `npm run preview`). Lighthouse:
> Accessibility 100, Best Practices 100, SEO 100 (home). Verified at 320, 390, 768, 1024,
> 1440 and 1760: no horizontal overflow; hero slideshow; studio scale-through; services
> wipe and final Interiors title; Approach stages and counter; full-bleed Experience
> poster/player; Contact and footer; direct `#contact` lands at 108px. The Projects
> chapter is a full-screen editorial three-column index: hover/focus reveals the image
> slice, activation opens the full-screen story, the chrome hides and scroll locks, the
> CTA opens the case study, and Exit, Escape or a click on empty space closes and returns
> focus to the column; phones use full-height stacked panels and open the case study on
> tap. Reduced motion removes the transitions and pins. The old 3D ring is parked; there is
> no WebGL in the current build. The old pages (`/services`, `/projects`, `/about`,
> `/work/*`) still render with the existing header.
>
> **Composition pass (live GitHub Pages, December 2026):** home nav is Studio / Services
> / Projects / About us / Contact; Studio goes to `/`, Contact lands `#contact` at 108px.
> Verified at 1440, 1024, 768, 390 and 320: Studio/Facts and Services/Services spacing,
> full-bleed project panels with the hover swap and edge-to-edge scrim, the
> Plan/Design/Visualize/Deliver scene and counter, and the full-bleed Experience poster +
> inline Drive player (desktop). Lighthouse on the live home: Accessibility 100, Best
> Practices 100, SEO 100. Axe and the full width matrix still to re-run before launch.
>
> **Post-restructure (live GitHub Pages):** Lighthouse Accessibility 100, Best
> Practices 100, SEO 100 on the home and the Al-Rashed case study. Manually checked the
> mobile menu, hash navigation, project panel links, next project, “All projects”, and
> direct project URLs through the 404 fallback. Also checked the four standalone pages
> (mastheads, services list, vertical archive, method/experience), route-based header nav
> with active states, page titles, and `Start a project` from both home and sub-pages. The
> notes below include the older pre-restructure baseline; re-run axe and the full width
> matrix before launch.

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
- The homepage opens directly on the Hero; the parked logo/quote intro is not mounted.
  The fixed site header is present from load, transparent over the hero, and fills once
  the hero scrolls past the bar.
- Project panels open their `/work/<slug>` case study. Deep links boot through the
  GitHub Pages `404.html` fallback; “All projects” and header links return to the home
  sections.
- The header, project pages and 404 all keep the logo/contact destinations correct.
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
- Increased mobile menu heading size constraints to prevent long labels clipping.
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
