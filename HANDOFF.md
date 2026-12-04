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

The site was last served at `http://127.0.0.1:3000`.

## Current state

- Working homepage is implemented, not a design document.
- Homepage order: Hero → Studio → Services → Selected Projects → Approach →
  TODECORE Experience → Contact → Footer.
- The old logo/quote opening is **parked**: `Opening.tsx`, `Intro.tsx`,
  `Opening.module.css`, `Intro.module.css` and `data/quote.ts` remain in the repo but are
  not mounted. Do not delete them; the user may revive the sequence later.
- The Hero is the first thing on load. The fixed site header is always mounted and stays
  transparent over the hero; the black fill appears once the hero has scrolled past it.
- The Studio section is active again, expanded into an introduction with the existing
  studio copy. The large facade image, the founder block and the Based/Working/Disciplines
  facts row were removed at the user's request; do not re-add them.
- Selected Projects panels link to `/work/<slug>` case studies. The case studies use the
  existing project facts, descriptions and archive imagery only.
- Routes: `/`, `/studio`, `/services`, `/projects`, `/about`, `/work/al-rashed`,
  `/work/marine-research-center`, `/work/ab-residence`, and a 404. GitHub Pages serves
  `404.html` for deep links.
- Production build, typecheck and lint pass after the restructure.
- Live QA after the restructure: Lighthouse Accessibility 100, Best Practices 100,
  SEO 100 on the home and the Al-Rashed case study. Manually checked the live home,
  section order, header states, mobile menu, project panel links, next project, “All
  projects”, and direct project URLs through the GitHub Pages 404 fallback. Also checked
  the four standalone pages, route-based nav active states, page titles, and cross-page
  contact jumps.
- The older axe/width-matrix baseline predates the new routes; re-run axe and the full
  responsive matrix before a production launch.
- Reduced-motion behaviour is preserved; the old quote intro's reduced-motion layout is
  parked with it.
- Dev server may be stopped between sessions; restart with `npm run dev`.
- Live preview: https://hossamalafandi.github.io/Todecore-Studio-Website/ — public GitHub
  Pages deployment from the public repo `hossamalafandi/Todecore-Studio-Website`.
  Every push to `main` deploys via `.github/workflows/deploy.yml`.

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
- **Final homepage order:** Hero → Studio → Services → Selected Projects → Approach →
  TODECORE Experience → Contact. The home page is unchanged by the header split below.
- **Header navigation:** Studio / Services / Projects / About us / Contact. The Studio tab
  goes to the homepage (`/`), not `/studio`; there is no separate Studio page in the nav.
  Services, Projects and About us remain real pages (`/services`, `/projects`, `/about`).
  Contact jumps to `#contact` on the home page (or `/#contact` from elsewhere). The logo
  goes home. `Start a project` also scrolls to `#contact`.
- **No founder block or personal name.** The founder block was added and then removed at
  the user's request. Do not publish a founder name, portrait or biography unless the user
  asks for it explicitly.
- **Project case studies:** `/work/al-rashed`, `/work/marine-research-center`,
  `/work/ab-residence`. Use only the existing project facts, descriptions and archive
  imagery; do not invent project narratives or credits.
- **Header over the hero:** while the opening/hero scene is on screen the fixed header is
  transparent (no bar fill, only its soft top gradient). The black translucent fill appears
  only once the hero's bottom has scrolled past the bar and the site content is underneath.
- **Hero topline alignment:** the hero's `ARCHITECTURE & DESIGN STUDIO / location` rule
  sits exactly at the bottom edge of the fixed header. Do not add extra top padding in
  `.content`; `padding-top: var(--header-height)` is intentional.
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
Lenis, Fontsource Lexend. No Three.js/WebGL/UI kit/CSS framework.

## Important implementation notes

- `src/data/media.ts` is the single media source of truth.
- `src/data/site.ts` holds project/capability/approach/navigation copy and project
  galleries. `src/data/pages.ts` holds the copy for the four standalone pages.
- `src/components/PageMasthead.tsx` and `PageContact.tsx` are the shared opening and
  closing blocks for those pages; each page has its own layout
  (`StudioPage`, `ServicesPage`, `ProjectsPage`, `AboutPage`).
- The old `Opening.tsx` quote intro is parked and not mounted. `Hero.tsx` is now the first
  section, with its own entrance timeline, parallax and slideshow.
- `src/components/StudioIntro.tsx` is active again: statement and studio copy. The large
  facade image, the founder block and the Based/Working/Disciplines facts row were removed
  at the user's request; do not re-add them.
- `src/components/SiteHeader.tsx` is always mounted. It stays transparent over the home
  hero and gains the glass fill once the hero has scrolled past the bar. On other pages it
  fills on scroll. Header items are route links; `Start a project` goes to `/#contact`.
- `src/components/Projects.tsx` panels are full-width image links to `/work/<slug>` case
  studies. The title sits on the image and crossfades to the description on hover/focus;
  touch devices show title, description and the facts line together. Do not put the copy
  back beside the image.
- `src/components/Experience.tsx` embeds the Google Drive walkthrough full-bleed (100vw)
  after a poster with a play control. Widths ≤700px open the walkthrough in Drive because
  the Drive player does not scale inside a phone-width iframe.
- `src/components/Approach.tsx` uses Plan / Design / Visualize / Deliver, and the counter
  updates as the pinned scene advances.
- `src/components/ProjectPage.tsx` builds a case-study page from the existing project
  data and archive gallery; `src/components/NotFound.tsx` handles 404s.
- `src/components/ScrollManager.tsx` scrolls project pages to the top and honours hash
  links after route changes. Hash targets land with their top 108px below the viewport
  top (bar height + 24px gap); a first-load hash is re-checked after 1.4s because pins
  and lazy media can change the page height.
- `src/App.tsx` owns the routes; `src/main.tsx` wraps the app in a `BrowserRouter` whose
  basename follows Vite's `BASE_URL`.
- `scripts/copy-404.mjs` copies `index.html` to `404.html` for GitHub Pages deep links.
- `src/components/Logo.tsx` is the TODECOR© wordmark. It is used in the header,
  mobile overlay, and giant footer.
- The project gallery is a pinned horizontal archive at ≥900px and a vertical stack
  below that / under reduced motion.
- The Approach section is similarly pinned on desktop and static elsewhere.
- The hero slideshow loads the active image plus a prefetched next image; inactive
  slides are not mounted.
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
- The last horizontal project panel has no extra dwell after the pin.
- Performance was not benchmarked by the Lighthouse tool used; bundle sizes are in
  the README.

## Suggested new-session prompt

> Read `README.md`, `design-system/TODECORE.md`, `design-system/ASSETS.md`,
> `design-system/QA.md`, `design-system/STRUCTURE.md`, and `HANDOFF.md`. Inspect the
> current TODECORE site. Continue from the existing implementation without rebuilding
> from scratch. Preserve the remote-media policy, the TODECOR© text logo, the current
> Hero → Studio → Services → Projects → Approach → Experience → Contact order, and the
> parked quote-intro code in `Opening.tsx` / `Intro.tsx`.
