# TODECORE — Session Handoff

This file exists because chat history is not carried into a new session. The project files are.

## Start here

Working directory:

`C:\Users\hossa\Downloads\TODECORE Studio - Website`

Read, in this order:

1. `README.md` — stack, structure, media policy, QA, limitations
2. `design-system/TODECORE.md` — art direction and token system
3. `design-system/ASSETS.md` — media inventory and missing assets
4. `design-system/QA.md` — what was verified
5. This file — non-obvious decisions and user preferences from the build conversation

Run:

```bash
npm install
npm run dev
```

The site was last served as a production preview at `http://localhost:3001` (run
`npm run build` first, then `npm run preview -- --port 3001`). `npm run dev` serves
`http://localhost:3000`; the dev server sometimes served stale CSS, so the preview is the
reliable way to judge visuals.

## Current state

### Latest (6 Dec 2026 — branch `immersive-home`, commit `66f5b45`)

- The palette is **true black** now: `--ink: #000000`, `--charcoal: #000000`,
  `--surface: #0a0a0a`, `--glass: rgba(0,0,0,0.58)`, and `#000000` in `index.html`
  (theme-color and the boot background). The user asked specifically for pitch black.
- The **hero is unchanged** from the framed-reveal version: masked line entrance, slow
  parallax, slideshow with ticks. The earlier idea of a scroll zoom into the hero was
  removed.
- A private **hero lab** exists at `/hero-lab` (`src/lab/HeroLab.tsx` +
  `.module.css`, unlinked, no header/footer): three rough one-screen directions with the
  real images — 01 kinetic type with a pointer-following circular aperture, 02 spatial
  project gallery, 03 cinematic film. **The user rejected all three.** It is a scratch
  page; keep or delete it, but do not present it as the new hero. The next hero direction
  is still undecided, so do not rebuild the hero without agreeing a direction first.
- The home wordmark was enlarged (`clamp(1.25rem, 1.6vw, 1.5rem)`), and the custom cursor
  is a light disc with an ink label (the inverse of the Halden reference) with a spring
  follow, hidden at rest and on touch/reduced motion.
- The Studio scene is **text only, centred** — the 3D word ring was removed. The dot of
  the “i” in “in” is an artificial DOM shape that grows with scroll until it fills the
  screen and hands over to Services. It is currently a white fill.
- Typecheck, lint and the production build pass on this state. Lighthouse/axe were last
  run before the true-black change; re-run them at the next milestone.

- The homepage is now an immersive, art-directed presentation rather than a stack of
  sections. It lives on the `immersive-home` branch; the live `main` site still serves the
  previous design until the new home is approved and merged.
- Home order: Hero → Studio → Services → Projects (editorial columns) → Approach →
  Experience → Contact → Footer.
- The home has **no conventional header**. `src/home/HomeChrome.tsx` renders a fixed
  wordmark, a numbered chapter rail (01–06), a full-screen `Index` overlay and a thin
  progress line. The old `SiteHeader` is rendered on every other route only.
- The home scenes live in `src/home/scenes/`. The old home components (`Hero.tsx`,
  `StudioIntro.tsx`, `Services.tsx`, `Projects.tsx`, `Approach.tsx`, `Experience.tsx`,
  `Contact.tsx`) are parked and not mounted; they remain for reference.
- Projects is an editorial three-column index (`src/home/scenes/ProjectsScene.tsx`) that
  fills the whole viewport, edge to edge. Hover/focus reveals that project's image as a
  vertical slice; activating a column opens a **fixed viewport overlay** that morphs from
  the clicked column's rectangle to the whole screen, so it fills the screen even when the
  section is not at the top. The page scroll is locked with a scrollbar-width
  compensation (no 10px jump), the home chrome hides, and the story's facts, description
  and `View project` link fade in. **Exit**, Escape, or a click on any empty space reverses
  the morph back to the column and returns focus there. On phones the columns are
  full-screen stacked panels that open the case study directly. The former 3D ring
  (`src/home/three/ProjectRoom.tsx`, `ProjectsFallback.tsx`) is parked and not mounted;
  the Three.js/fiber dependencies stay installed but are absent from the build.
- The home has a **custom cursor** (`src/home/CustomCursor.tsx`): a small light dot that
  grows into a labelled disc over targets (`View`, `Exit`, `Index`, `Go`, `Play`,
  `Download`, `Email`). It follows the pointer with a soft spring, updates when the page
  scrolls under it, and is disabled on touch and with reduced motion. The native cursor is
  hidden only on desktop, and the cursor is aria-hidden.
- The studio statement now hands over to Services with the growing dot of the “i” in
  “in” (an artificial shape, not a scaled image); Services pins one stage and wipes the
  interior scene over the architecture scene; Approach pins four stages;
  Experience is a full-width **19:6** poster/inline player (the frame now matches the
  source, so no side bars) with a large **Download the demo** invitation to
  `https://todecore.systeme.io/c825b03e`; Contact closes into the existing oversized footer
  wordmark. The Studio scene now uses the site ink rather than charcoal.
- Routes are unchanged: `/`, `/studio`, `/services`, `/projects`, `/about`,
  `/work/al-rashed`, `/work/marine-research-center`, `/work/ab-residence`, and a 404.
  Every non-home route keeps the old header and its own layout.
- Typecheck, lint, the production build and Lighthouse on the preview pass
  (Accessibility 100, Best Practices 100, SEO 100). Verified at 320/390/768/1024/1440/1760,
  reduced motion and WebGL-off.
- Dev server: `npm run dev` (localhost:3000). Production preview: `npm run preview`
  (localhost:3001 after `npm run build`).
- Live URL (previous design until merge): https://hossamalafandi.github.io/Todecore-Studio-Website/
  — public GitHub Pages from `main`; every push to `main` deploys.

## User preferences from the build conversation

These are not all obvious from the code, so preserve them:

- **Do not bundle photography.** All imagery is hosted remotely on the studio’s Imgur
  account; the Experience video opens from Google Drive. The user explicitly rejected
  downloading images into the project to keep the site size down.
- Imgur returns 403 when the request carries a localhost referrer. `ResponsiveImage`
  uses `referrerPolicy="no-referrer"`; keep it.
- **Logo:** the supplied logo is a typographic **TODECOR©** wordmark, not TODECORE.
  It was recreated in text, not an image. The logo uses heavy weight and very tight
  character spacing (−0.065em), with a superscript ©. It must not include the
  “Architecture & design” descriptor. The full studio name remains TODECORE Studio in
  body copy and metadata.
- **Quote effect (parked, do not mount unless asked):** the studio quote is “Real artists
  in the name of architecture”. The full logo → quote → hero sequence is preserved in
  `Opening.tsx`, `Intro.tsx` and `data/quote.ts`, but the current homepage starts directly
  with the hero. The old sequence: logo + “Scroll to begin”, then “Real artists” →
  “in the name” → “of architecture” one line at a time, centered, each replacing the
  previous; then the black layer dissolves to reveal the hero. Do not delete this code.
- **Final homepage order:** Hero → Studio → Services → Projects (editorial columns) →
  Approach → Experience → Contact → Footer.
- **Home navigation:** the home has no header bar. The wordmark, chapter rail and Index
  overlay are the navigation; the Index lists the six chapters and a secondary row for the
  Services page, Projects archive and About us. The old header (Studio / Services /
  Projects / About us / Contact) appears only on non-home routes; there, Studio still goes
  to `/` and Contact jumps to `/#contact`.
- **No founder block or personal name.** The founder block was added and then removed at
  the user's request. Do not publish a founder name, portrait or biography unless the user
  asks for it explicitly.
- **Project case studies:** `/work/al-rashed`, `/work/marine-research-center`,
  `/work/ab-residence`. Use only the existing project facts, descriptions and archive
  imagery; do not invent project narratives or credits.
- **Header on non-home pages:** fixed and transparent over a page hero, filled once the
  page content scrolls under it. The home's chrome is separate and always present.
- **Home composition:** full-screen scenes, edge-to-edge imagery, monumental type, and a
  full-screen editorial project index. Do not turn the scenes back into boxed sections or
  cards.
- **Projects interaction:** hover/focus reveals a project's image slice; activating a
  column opens the full-screen story. Exit, Escape, or clicking empty space closes it; the
  story's `View project` opens the case study. Keep the 3D ring parked unless the user asks
  to bring it back.
- **No invented company history, clients, awards, statistics, partnerships, or
  credentials.** Existing archive work is labelled honestly:
  - Al-Rashed — collaboration with DAK
  - Marine Research Center — academic project, Al-Wataniya Private University
  - AB Residence — independent interior commission
- Architecture and interiors are the core identity. TODECORE Experience is a secondary
  additional capability, not the homepage focus.
- Avoid generic AI/SaaS aesthetics: no rounded card grids, no purple/neon gradients,
  no random 3D objects, no stock-looking imagery, no excessive animation.
- The user did not want the homepage to read as a personal portfolio. The project
  imagery came from the existing portfolio because it was the only genuine source;
  the site is branded and structured as TODECORE Studio.

## References studied

ZHA, UNStudio, TOCCI, Kabizzu and Poché. Principles translated:

- ZHA: monumental image scale, quiet nav, type as architecture.
- UNStudio: project storytelling and horizontal browsing.
- TOCCI: dark cinematic hero, process as narrative.
- Kabizzu: restrained pacing, image reveal, sticky scenes.
- Poché: editorial negative space and large imagery.

No reference imagery or copy was reused.

## Toolkit

Installed skills:

- Anthropic Frontend Design — `.agents/skills/frontend-design`
- Vercel Web Design Guidelines — `.agents/skills/web-design-guidelines`
- UI UX Pro Max — `.opencode/skills/ui-ux-pro-max` (CLI also installed its companion
  skill folders)

Production libraries: React 19, Vite 8, TypeScript 5.9, GSAP 3.15 + ScrollTrigger,
Lenis, Fontsource Lexend. Three.js + @react-three/fiber are installed only for the parked
3D project room and are not imported by the current build. No UI kit or CSS framework.

## Important implementation notes

- `src/data/media.ts` is the single media source of truth.
- `src/data/site.ts` holds project/capability/approach/navigation copy and project
  galleries. The home's tighter approach/experience copy is in
  `src/home/lib/content.ts`. `src/data/pages.ts` holds the copy for the four standalone
  pages.
- `src/components/PageMasthead.tsx` and `PageContact.tsx` are the shared opening and
  closing blocks for those pages; each page has its own layout
  (`StudioPage`, `ServicesPage`, `ProjectsPage`, `AboutPage`).
- The old `Opening.tsx` quote intro is parked and not mounted. `Hero.tsx` is now the first
  section, with its own entrance timeline, parallax and slideshow.
- `src/components/StudioIntro.tsx` is active again: statement and studio copy. The large
  facade image, the founder block and the Based/Working/Disciplines facts row were removed
  at the user's request; do not re-add them.
- `src/components/SiteHeader.tsx` is rendered on every route **except** `/`; the home
  uses `src/home/HomeChrome.tsx` instead. The old header keeps its transparent→glass
  behaviour on non-home pages. Do not render both.
- The home scenes are in `src/home/scenes/`: `HeroScene`, `StudioScene`, `ServicesScene`,
  `ProjectsScene`, `ApproachScene`, `ExperienceScene`, `ContactScene`. The old home
  components are parked; do not mount them alongside the new scenes.
- `src/home/three/ProjectRoom.tsx` is the parked 3D ring. It is **not imported** by the
  home any more; do not mount it unless the user asks for the 3D direction again. The
  dependencies and files are kept for that possibility.
- `src/home/scenes/ProjectsScene.tsx` is the current Projects chapter: a full-screen
  three-column editorial index over clipped full-frame image layers, a hover/focus
  reveal, and a full-screen story on activation with a `View project` link. While the
  story is open the chrome is hidden, scrolling is locked and focus is trapped between
  Exit and the CTA; Exit, Escape or a click on empty space closes it. The mobile version
  stacks full-height columns with their images and opens the case study on tap. Keep the
  accessible names coming from the visible text (the sr-only action text), not an
  `aria-label` that reorders it.
- The home chrome is fixed and home-only: wordmark, chapter rail, Index dialog and a
  progress line. The Index is the only navigation on the home; it includes the standalone
  page links. Keep the focus trap, Escape close and `lockScroll` behaviour.
- The Services stage pins once and wipes the Interiors layer over Architecture; the
  Studio statement and Approach stages use pinned scrub timelines. All are desktop-only
  and fall back to static stacked scenes under 900px and reduced motion.
- Hash targets land with their top 108px below the viewport top; a first-load hash is
  re-checked after 1.4s because pins and lazy media can change the page height.
- `src/components/ProjectPage.tsx` builds a case-study page from the existing project
  data and archive gallery; `src/components/NotFound.tsx` handles 404s.
- `src/App.tsx` owns the routes and conditionally hides `SiteHeader` on the home;
  `src/main.tsx` wraps the app in a `BrowserRouter` whose basename follows `BASE_URL`.
- `scripts/copy-404.mjs` copies `index.html` to `404.html` for GitHub Pages deep links.
- `src/components/Logo.tsx` is the TODECOR© wordmark. It is used in the home chrome,
  header, mobile overlay and giant footer.
- The hero slideshow loads the active image plus a prefetched next image; inactive
  slides are not mounted, and the timer pauses when the hero leaves the viewport.
- All GSAP contexts, ScrollTriggers, timers and listeners clean up on unmount.
- External Google Drive links use `target="_blank"` with `rel="noreferrer"`.

## Placeholders and missing assets

- Email: `hello@todecore.com` — placeholder; replace with the real studio address.
- Domain: `todecore.com` — placeholder in canonical, OG, JSON-LD and sitemap.
- Experience video: Google Drive URL; swap for Vimeo/YouTube if preferred.
- Technical drawings / app stills hosted on Google Sites cannot be hotlinked; upload
  to Imgur/Drive before adding them.
- Need final project credits, built-work photography, logo SVG if one exists, legal
  pages, and project detail content.
- Full list in `design-system/ASSETS.md`.

## Known limitations

- Client-rendered React app with SPA routes; deep project links rely on the GitHub Pages
  `404.html` fallback. Add SSG/prerender before a production SEO launch.
- No CMS, contact form or analytics.
- Case-study galleries reuse the existing archive imagery; Marine Research Center has
  only two images and AB Residence has four.
- The Studio scene is **text only and centred**, with the copy beneath. The dot of the
  “i” in “in” is an artificial DOM shape that grows with scroll to fill the screen and
  hands over to Services. The old 3D word ring is gone; do not reintroduce it unless the
  user asks.
- The hero lab at `/hero-lab` is a scratch comparison page; the user rejected all three
  directions. Do not build on top of it without a new decision from the user.
- The home is on the `immersive-home` branch; the live site remains the previous design
  until the new home is approved and merged.
- The parked Three.js room still depends on `three` and `@react-three/fiber`; those
  packages are installed but excluded from the current build.
- Performance was not benchmarked beyond Lighthouse on the preview; bundle sizes are in
  the README.

## Suggested new-session prompt

> Read `HANDOFF.md` first (especially “Latest”), then skim `README.md` and
> `design-system/TODECORE.md`. We are continuing the TODECORE homepage on the
> `immersive-home` branch — do not rebuild from scratch and do not merge to `main`.
> The palette is true black. The hero is still the original framed-reveal version; I
> rejected the three directions in the private `/hero-lab`, so do not treat them as the
> new hero. Today I want to work on: **[say what you want to change]**.
> Before changing anything, tell me in a few lines what you plan to do and wait for my OK.
