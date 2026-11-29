# TODECORE Studio — Homepage v0.1

A first working homepage for TODECORE Studio: architecture, interiors, visualization,
technical delivery, and TODECORE Experience.

The design direction is a dark architectural gallery: edge-to-edge imagery, monumental
Lexend typography, restrained glass UI, and a small number of deliberately orchestrated
motion moments. It is not a personal portfolio page; project credits are attached where
the source work is academic, independent, or a collaboration.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ (built with Node 24.19).

```bash
npm install
npm run dev
```

Open the printed local URL. Other commands:

```bash
npm run build      # type-check + production build
npm run preview    # preview the production build
npm run lint       # ESLint
npm run typecheck  # tsc project build
```

## Deploy

The live site is on GitHub Pages:

**https://hossamalafandi.github.io/Todecore-Studio-Website/**

Repo: `hossamalafandi/Todecore-Studio-Website` (public).

Deployment is automatic: pushing to `main` runs `.github/workflows/deploy.yml`, which
builds with `npm run build:pages` (Vite base `/Todecore-Studio-Website/`) and publishes
the `dist` folder. There is no separate `gh-pages` branch to maintain.

Because the site is served from a repo subpath, the base path in `build:pages` must match
the repository name. Local `npm run dev` and `npm run build` stay at `/`.

No environment variables are required. An internet connection is required because all
photography and the Experience walkthrough are hosted remotely.

## Stack

- React 19 + TypeScript 5.9
- Vite 8
- GSAP 3.15 + ScrollTrigger
- Lenis 1.3 smooth scrolling
- Lexend Variable via Fontsource
- No Three.js, WebGL, UI kit, or CSS framework

## Installed design skills

- **Anthropic Frontend Design** — `.agents/skills/frontend-design`
- **Vercel Web Design Guidelines** — `.agents/skills/web-design-guidelines`
- **UI UX Pro Max** — `.opencode/skills/ui-ux-pro-max` (installed with
  `npx ui-ux-pro-max-cli init --ai opencode`)
- The UI UX Pro Max CLI also created its bundled companion skill folders. They are not
  used by this homepage.

The UI UX Pro Max design-system query was used for its "Scroll-Triggered Storytelling"
pattern and anti-pattern checklist. Its suggested Brutalism/Archivo direction was
deliberately overridden by the brief's Lexend, near-black, architectural art direction.

The first screen is the **Opening**: only the TODECOR© logo and a scroll cue. Scrolling
then reveals “Real artists”, “in the name” and “of architecture” one at a time, each
replacing the previous line. When the quote finishes it dissolves in place and the Hero
is revealed underneath — the page never scrolls down to a separate hero section. The
fixed site header mounts with that reveal, so navigation arrives with the hero.

## Design references studied

- **ZHA** — monumental image scale, quiet navigation, type as architecture.
- **UNStudio** — project storytelling and horizontal browsing.
- **TOCCI** — dark, cinematic hero and process as narrative.
- **Kabizzu** — restrained pacing, image reveals, sticky scenes.
- **Poché** — editorial restraint, negative space, large imagery.

These were used as principles, not templates. No reference imagery or copy is reused.

## Structure

```
src/
  App.tsx
  main.tsx
  components/
    SiteHeader.tsx        fixed glass nav + mobile overlay menu (mounted with hero reveal)
    Logo.tsx              typographic TODECOR© wordmark
    Opening.tsx           pinned quote intro + in-place hero reveal
    Intro.tsx             quote overlay (logo, scroll cue, three lines)
    Hero.tsx              full-screen slideshow, primary statement
    StudioIntro.tsx       parked — not mounted (Studio section removed)
    Projects.tsx          pinned horizontal archive / vertical fallback
    Services.tsx          Architecture + Interiors, supporting capabilities
    Approach.tsx          pinned four-stage process scene / static fallback
    Experience.tsx        TODECORE Experience + walkthrough poster
    Contact.tsx           closing invitation and contact
    SiteFooter.tsx        oversized closing wordmark
    ResponsiveImage.tsx
    Icons.tsx
  data/
    media.ts              all remote image/video URLs
    image.ts              Imgur URL helper
    site.ts               projects, capabilities, approach, navigation, copy
  hooks/
    useSmoothScroll.ts
    useActiveSection.ts
    useMediaQuery.ts
  lib/motion.ts           GSAP, Lenis, scroll helpers
  styles/
    tokens.css            colour/type/space tokens
    global.css            reset, accessibility, shared utilities
```

## Media hosting

**No photography is bundled in the site.** Images are referenced directly from the
studio's existing Imgur account; the Experience walkthrough opens from Google Drive.
`src/data/media.ts` is the single place to replace URLs.

The logo is also text, not an image: `Logo.tsx` recreates the supplied **TODECOR©**
wordmark in Lexend 800 with tight negative tracking. The full studio name remains
TODECORE Studio in body copy and metadata.

Important: Imgur blocks requests carrying a localhost referrer. All remote images use
`referrerPolicy="no-referrer"` in `ResponsiveImage`. Keep that attribute if you change
the host.

Project media is intentionally limited to images that can be verified against the
existing portfolio:

- **Al-Rashed** — built residential complex, Riyadh. Exterior architecture and interior
  collaboration with DAK.
- **Marine Research Center** — academic project, Al-Wataniya Private University, Latakia.
- **AB Residence** — independent interior commission, Hama.
- **TODECORE Experience** — real-time walkthrough developed in Unreal Engine.

The Al-Rashed construction photos were not used because they carry visible timestamp
watermarks. The Marine technical presentation board and the Experience app stills are
hosted on Google Sites, which does not permit hotlinking; they are not used. If you want
them on the homepage, add them to Imgur/Drive and update `media.ts`.

## Motion

- Lenis is initialised only when `prefers-reduced-motion: no-preference`.
- ScrollTrigger drives the opening intro quote, image expansion, horizontal archive,
  pinned approach scene, image parallax, and section reveals.
- The hero loads the active image plus a prefetched next image; inactive slides are not
  mounted until needed.
- Reduced motion disables Lenis, pinning, horizontal movement, parallax, hero autoplay
  and entrance animations. The opening intro shows the full quote statically and the
  page remains a readable vertical layout.
- All GSAP contexts, ScrollTriggers, intervals and listeners are cleaned up on unmount.

## Quality checks completed

- Opened and inspected the running site at **1440, 1024, 768, 390 and 320 px**.
- Inspected reduced-motion layouts at desktop.
- Tested the mobile menu: focus moves to close, tab stays inside the dialog, Escape closes,
  focus returns to the menu button.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm run build` — pass. Production bundle: ~398 KB JS / 130 KB gzip, ~48 KB CSS /
  10 KB gzip, fonts ~88 KB; zero bundled photography files (only the small favicon SVG).
- Lighthouse (production preview): **Accessibility 100, Best Practices 100, SEO 100**,
  no reported failures. Performance was not benchmarked by this tool.
- axe-core: **0 violations** on desktop, mobile, and open mobile menu. The only incomplete
  check was colour contrast over photographic backgrounds; the relevant text sits over
  measured dark scrims and was visually checked.
- Vercel Web Interface Guidelines were used as a manual review: skip link, focus states,
  labels, image dimensions, reduced motion, safe areas, semantic headings, external link
  rel attributes, no `transition: all`, no clickable divs.

## Known limitations / unfinished

- **The email address is a placeholder.** `hello@todecore.com` and the canonical/OG domain
  `todecore.com` must be confirmed or replaced. Search for `hello@todecore.com`.
- The Experience section currently links to a Google Drive walkthrough. Swap the URLs in
  `src/data/media.ts` for a Vimeo/YouTube embed when the studio has one.
- The site is a single-page Vite app. There are no project detail pages; "Request the full
  index" goes to Contact. Meta tags and JSON-LD are in `index.html`, but content is rendered
  client-side. For production SEO, add SSG/prerender or migrate the route shell to Next.js.
- No contact form/backend, analytics, CMS, or privacy/cookie policy.
- The project archive uses existing portfolio renders, not commissioned project
  photography. See `design-system/ASSETS.md`.
- The last horizontal panel has no extra dwell after the pin; it is visible at the end of
  the gallery scroll. Add a hold if you want a longer rest.
- No custom 404 page (single route).
- The giant footer wordmark is intentionally cropped at the baseline.
