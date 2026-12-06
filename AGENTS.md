# TODECORE Studio — project rules

Read `HANDOFF.md` before doing anything. It is the source of truth for the current state,
the user's preferences and the non-obvious decisions. Then skim `README.md` and
`design-system/TODECORE.md`.

## Working agreement

- The user does not read code. Explain in plain language, short answers first, no long
  reports.
- Before building or changing anything: say what you plan to do in a few lines, then wait
  for an OK.
- Work in small batches of adjustments. Lighthouse and full QA only at milestones.
- The homepage is the current focus. Do not touch `/services`, `/projects`, `/about` or
  `/work/*` unless asked.

## Hard rules

- Work on the `immersive-home` branch. Never merge or push to `main`; the live site keeps
  the previous design until the user approves.
- The palette is pitch black (`#000000`). Do not soften it back.
- Brand is the typographic **TODECOR©** wordmark, not TODECORE. No descriptor under it.
- All photography stays remote (Imgur / Google Drive). Do not download assets into the
  repo. Keep `referrerPolicy="no-referrer"` on images.
- Never invent project facts, clients, awards, statistics or history.
- Avoid generic AI/SaaS aesthetics: no card grids, neon gradients, random 3D objects.

## Hero status (important)

- The hero is still the original framed-reveal version (masked lines, parallax,
  slideshow). A scroll-zoom version was tried and removed.
- The private `/hero-lab` page holds three alternative directions. **The user rejected all
  three.** Do not build on it or present it as the new hero.
- A new hero direction is undecided. Agree the direction with the user before building.

## Commands

- `npm run dev` → `http://localhost:3000`
- `npm run build` then `npm run preview -- --port 3001` → `http://localhost:3001`
  (the preview is the reliable way to judge visuals; dev sometimes serves stale CSS)
- `npm run typecheck`, `npm run lint`
