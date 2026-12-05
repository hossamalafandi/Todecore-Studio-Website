# Immersive Home Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** Rebuild the TODECORE homepage as one continuous, art-directed presentation with a draggable 3D project room, leaving every other page untouched.

**Architecture:** A home-only shell (`src/home/`) renders six full-screen scenes over the existing Lenis/ScrollTrigger stack. The 3D room is a lazy Three.js/fiber chunk used only where the spec calls for it; all other transitions are GSAP/CSS. The shared header and footer behaviour on other routes is unchanged.

**Tech Stack:** React 19, Vite 8, TypeScript, GSAP + ScrollTrigger, Lenis, Three.js + @react-three/fiber, CSS modules.

**Spec:** `docs/superpowers/specs/2026-12-05-immersive-home-design.md`

> **Update (2026-12-05):** Task 4 below (the 3D projects room) was superseded before
> merge. The Projects chapter is now the editorial column showcase in
> `ProjectsScene.tsx`; the Three.js room files are parked and not imported.

## Global Constraints

- Scope is `/` only. Do not change `/services`, `/projects`, `/about`, `/work/*`, `/studio`, the 404 page or their header behaviour.
- Palette and type: existing tokens (`--ink`, `--charcoal`, `--sand`, `--white`, `--muted`, `--line`), Lexend.
- No new project content, invented history, clients or credentials.
- No post-processing, no particle systems, no 3D decoration outside the project room.
- Three.js must not be in the initial bundle; the room is lazy-loaded near its chapter.
- Reduced motion and widths below 900px get no WebGL room and no pinned scrub.
- Verified with `npm run typecheck`, `npm run lint`, `npm run build:pages`, plus browser checks at 320/390/768/1024/1440/1760.

## Review Focus

- The project ring must never trap the visitor or hide the active project’s copy/CTA; scrolling past always exits.
- Dragging must not fire the “open project” click; a small movement threshold is required.
- The home must never show both the old fixed header and the new chrome.
- A first-load direct hash must land below the bar after pins settle.
- Reduced motion must not autoplay the hero or animate the ring.

---

### Task 1: Home shell, chrome and index

**Files:**
- Create: `src/home/ImmersiveHome.tsx`, `src/home/HomeChrome.tsx`, `src/home/HomeChrome.module.css`, `src/home/IndexOverlay.tsx`, `src/home/IndexOverlay.module.css`, `src/home/lib/useActiveChapter.ts`, `src/home/lib/useMediaQuery.ts`, `src/home/lib/useReducedMotion.ts`
- Modify: `src/components/HomePage.tsx`, `src/App.tsx`
- Keep: all existing home section components parked (not mounted)

**Interfaces:**
- `ImmersiveHome` renders `<HomeChrome />` + `<main>` with scene placeholders carrying ids `#top`, `#studio`, `#services`, `#projects`, `#approach`, `#experience`, `#contact`.
- `HomeChrome` consumes `useActiveChapter(chapters)` and `scrollToHash`; index overlay uses `lockScroll`.
- Chapters: `[{ id: "studio", label: "Studio" }, ... "Contact"]`.

- [ ] Add the home-only chrome (wordmark, right chapter rail, Index button, top progress line) and the full-screen index overlay with chapter links plus the secondary page links (`/services`, `/projects`, `/about`).
- [ ] Hide `SiteHeader` on `/` only; render `HomeChrome` there. Keep the footer.
- [ ] Replace `HomePage`’s children with `ImmersiveHome` placeholders so the old sections are no longer mounted.
- [ ] Verify: `npm run typecheck && npm run lint`; load `/` and `/services`; `/` shows only the new chrome, `/services` still shows the old header; Index opens, traps focus, closes on Escape, and each link lands.

### Task 2: Hero and Studio scenes

**Files:**
- Create: `src/home/scenes/HeroScene.tsx`, `HeroScene.module.css`, `StudioScene.tsx`, `StudioScene.module.css`
- Consume: `heroSlides`, `site`, `media` from data; `gsap`, `ScrollTrigger` from lib/motion

**Interfaces:**
- Both accept no props; they own their refs and timelines.
- Hero keeps the three-slide crossfade, its title, and a pause control; no conventional header row.
- Studio is a pinned statement that scales until the viewer passes through it; the navigation to Services is a scale/fade handoff, not a section fade-in.

- [ ] Build the hero: full-screen slideshow, cursor parallax, giant masked title, bottom slide index + scroll cue, reduced-motion static first slide.
- [ ] Build the studio: chapter label, two-line statement, copy + facts column; scrubbed scale for the second line; on release the next section begins at full size.
- [ ] Verify visually at 1440 and 390; no console errors; typecheck/lint pass.

### Task 3: Services and Approach scenes

**Files:**
- Create: `src/home/scenes/ServicesScene.tsx`, `.module.css`, `ApproachScene.tsx`, `.module.css`

- [ ] Services: two full-screen architecture/interior scenes with edge-to-edge imagery, oversized titles, scope lists, and a spatial reveal between them (sticky + clip-path), not a fade.
- [ ] Approach: pinned scene over the existing approach image; Plan/Design/Visualize/Deliver scale through the camera, with the counter and a thin rail; static fallback under 900px/reduced motion.
- [ ] Verify visually and with typecheck/lint.

### Task 4: Projects room (3D + fallback)

**Files:**
- Create: `src/home/scenes/ProjectsScene.tsx`, `.module.css`, `src/home/scenes/ProjectsRoom.tsx` (lazy), `ProjectsFallback.tsx`, `ProjectsFallback.module.css`, `src/home/three/ProjectRing.tsx`, `src/home/three/ProjectFrame.tsx`, `src/home/lib/useWebGL.ts`
- Modify: `package.json` (three, @react-three/fiber)

**Interfaces:**
- `ProjectsScene` owns chapter id and active index, renders the lazy room when `useProjectsRoomEnabled()` is true, otherwise `ProjectsFallback`.
- `ProjectsRoom` props: `{ active: number; onActive: (i: number) => void; onOpen: (i: number) => void }`.
- `ProjectFrame` props: `{ project: Project; offset: number; active: boolean }`; frames face the camera on a shallow arc; drag uses a movement threshold before click.
- DOM overlay shows the active project’s index, title, subtitle, description, facts and “View project”; number buttons and arrow keys change the active project.

- [ ] Install `three` and `@react-three/fiber`; dynamic-import the room so it is absent from the entry chunk.
- [ ] Build the ring with textured planes, dark frame boxes, fog/vignette, damped active position, drag inertia, snap, cursor tilt, and scroll-held pin (~120vh) that releases.
- [ ] Build the fallback: horizontal snap gallery on mobile, stacked archive under reduced motion.
- [ ] Verify: no drag-triggered navigation; keyboard changes project; CTA opens `/work/<slug>`; WebGL disabled fallback works; bundle check shows the Three chunk separate.

### Task 5: Experience, Contact and composition

**Files:**
- Create: `src/home/scenes/ExperienceScene.tsx`, `.module.css`, `ContactScene.tsx`, `.module.css`

- [ ] Experience: full-bleed poster that opens into the inline Drive player on desktop; minimal copy; phones open Drive; clip-path reveal from a light line.
- [ ] Contact: full-screen closing type, email/categories, integrated TODECOR wordmark rising from the bottom; no extra card.
- [ ] Tune scene spacing and handoffs; ensure no double footers or orphan labels.

### Task 6: Polish, performance and QA

- [ ] Add `docs` note in `HANDOFF.md` and `design-system/STRUCTURE.md`; add a QA entry.
- [ ] Lighthouse on the preview; aim 100 accessibility / best practices / SEO; record performance.
- [ ] Test 320/390/768/1024/1440/1760, keyboard, reduced motion, WebGL-off.
- [ ] Merge to `main` only after approval; deploy via the existing workflow; verify the live home and confirm other routes unchanged.
