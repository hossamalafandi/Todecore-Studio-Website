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
- Homepage sections: Opening (quote intro + in-place Hero reveal) →
  Selected Work → Capabilities → Approach → TODECORE Experience → Contact → Footer.
- The Studio section was removed at the user's request, along with the “Technical
  practice” note inside Capabilities. `StudioIntro.tsx` is parked but not mounted.
- The first screen is the Opening only: logo + “Scroll to begin”. The fixed site header
  is not mounted until the hero is revealed, so the intro is genuinely the first thing seen.
- The quote is the intro of the opening scene. `Opening.tsx` owns the pinned sequence;
  `Intro.tsx` is the quote overlay and `Hero.tsx` is the hero underneath. After the quote,
  the intro dissolves and the hero appears in the same viewport — the page does not scroll
  down to a separate hero section.
- Production build, typecheck and lint pass.
- Lighthouse (production preview): Accessibility 100, Best Practices 100, SEO 100.
- axe-core: 0 violations on desktop, mobile, open mobile menu, and reduced motion.
- Responsive review at 1440, 1024, 768, 390 and 320 px.
- Reduced-motion review completed.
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
- **Quote effect:** the studio quote is “Real artists in the name of architecture”.
  It is the **intro of the opening scene**, not a separate section.
  First load: only the TODECOR© logo and “Scroll to begin”, with no site header.
  Scroll: “Real artists” appears alone in the center, leaves upward, then “in the name”,
  then “of architecture”. Each line replaces the previous one; the full quote is never
  visible at once. After the quote, the black intro layer dissolves in place and the Hero
  is revealed underneath in the same viewport; the fixed header mounts with that reveal.
  The page must not scroll down to a second, separate hero section.
  Implemented in `Opening.tsx` as a 440% pinned sequence. Reduced motion shows a static
  intro with the complete quote, then the hero.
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
- `src/data/site.ts` holds project/capability/approach/navigation copy.
- `src/components/Opening.tsx` owns the opening intro. It renders the quote overlay
  (`Intro.tsx`) above the hero (`Hero.tsx`) in one pinned grid stage, reveals
  `Real artists` → `in the name` → `of architecture` one at a time in a centered absolute
  stack, then dissolves the black intro in place to reveal the hero underneath. Each line
  leaves before the next appears. The sequence is pinned for 440%.
- `src/components/Hero.tsx` is the hero layer of that stage. It holds the slideshow only;
  the opening timeline animates its media clip and text. After the pin it scrolls away
  normally to the Selected Work section.
- The site header is conditionally mounted in `App.tsx` when the opening timeline reaches
  the hero reveal, so navigation arrives with the hero.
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

- Single-page Vite app; no project detail routes, CMS, contact form, analytics.
- Client-rendered content; add SSG/prerender before a production SEO launch.
- The last horizontal project panel has no extra dwell after the pin.
- Performance was not benchmarked by the Lighthouse tool used; bundle sizes are in
  the README.

## Suggested new-session prompt

> Read `README.md`, `design-system/TODECORE.md`, `design-system/ASSETS.md`,
> `design-system/QA.md`, and `HANDOFF.md`. Inspect the current TODECORE homepage.
> Continue from the existing implementation without rebuilding from scratch. Preserve
> the remote-media policy, the TODECOR© text logo, and the pre-hero intro quote sequence.
