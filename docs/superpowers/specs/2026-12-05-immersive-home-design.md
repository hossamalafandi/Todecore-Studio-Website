# TODECORE — Immersive Home Design

Date: 2026-12-05
Status: proposed
Scope: `/` only. All other routes, their layouts and the existing `SiteHeader` stay as they are.

> **Update (2026-12-05):** the Projects chapter was changed again at the user's request
> to an editorial column showcase (hover image reveals, full-frame story expansion). The
> 3D project room described below is parked in `src/home/three/` and is not mounted.

## Intent

Turn the homepage from a well-designed scrolling site into one continuous,
art-directed presentation: a sequence of architectural scenes connected by
transitions, with a navigable 3D exhibition of the projects at its centre. The
visitor should be led through the story by scroll, but be free to explore the
work inside the projects room.

Why: the studio sells spatial experience. The site should demonstrate that
judgement — composition, depth, light, pacing — instead of describing it in
stacked sections.

## Goals

- One continuous composition, not a stack of independent sections.
- Full-screen and edge-to-edge by default; no cards, no boxed layouts.
- Oversized typography as a visual object, not only as headings.
- Scroll-directed scene transitions (scale-through, reveal, depth, parallax).
- A real 3D project room: draggable, scroll-aware, clickable, with keyboard
  access.
- Keep the established palette, type and dark cinematic atmosphere.
- Fast first paint, lazy 3D, solid phone and reduced-motion fallbacks.
- Home-only: other pages and their header remain untouched.

## Non-goals

- No new project content, invented history, clients or credentials.
- No redesign of `/services`, `/projects`, `/about`, `/work/*` or the 404 page.
- No CMS, no contact form backend, no e-commerce, no audio.
- No post-processing bloom/DOF or physics toys that cost frames without meaning.
- No generic “futuristic” 3D: no random floating cubes, neon grids, glass orbs.

## Anti-goals

- A page that feels like a standard site with a WebGL demo bolted on.
- Motion that fights reading or causes nausea.
- A 3D room that traps the visitor or hides the work behind interaction.
- Effects that only work on a large desktop.

## Approaches considered

1. **Directed scroll + free project room** — chosen. Scroll directs chapters;
   the projects chapter is a 3D room the visitor can drag, rotate and click.
2. One continuous 3D world — rejected: heavy, hard to read, risks feeling like
   a demo, long build.
3. Editorial scroll with 3D accents — rejected: too close to the current site;
   does not deliver the requested shift.

## Experience map

Chapters keep the existing numbering: 01 Studio, 02 Services, 03 Projects,
04 Approach, 05 Experience, 06 Contact. The hero is the entry, not a numbered
chapter.

### Entry / Hero
Full viewport. The current three-image slideshow stays, with the title
“Architecture at its core.” as the foreground layer. Cursor movement shifts
image and type at different rates. Minimal chrome only: wordmark, chapter rail,
Index control, a thin progress line. On scroll the image pushes back and the
type moves toward the viewer; the studio scene is revealed behind it. No bar,
no nav row.

### 01 Studio
The statement is the visual. “The essential, designed in full.” enters as
monumental type; the copy and the three facts sit in a narrow column at a
different depth. On scroll, the second line scales up until the viewer passes
through it; Services is revealed behind the word. The section carries no image
(the facade image was removed deliberately).

### 02 Services
Two full-screen scenes, one per discipline. The architectural image is
edge-to-edge; the discipline title is oversized over it, with its scope list as
a thin column. The second scene enters through a spatial wipe (image sliding in
from depth, type moving the other way), not a fade. The last image becomes the
first frame of the projects room.

### 03 Projects — the 3D room
A full-screen WebGL scene with three large frames arranged on a shallow arc:
Al-Rashed, Marine Research Center, AB Residence. Each frame carries the real
project image and a dark frame edge; the active frame is centred, sharp and
slightly forward, the others recede and dim.

- Drag (pointer or touch) rotates the ring with inertia and snaps to the
  nearest project.
- Scroll holds the room for ~120vh and adds a gentle rotation; it never traps
  the visitor.
- Arrow keys, number buttons and the DOM project index move between projects.
- The active project’s number, title, subtitle, description, facts and “View
  project” link are DOM elements over the canvas, fully readable and clickable.
  Clicking the active frame opens `/work/<slug>`.
- A small “Drag to explore” cue fades after the first interaction.
- Exit: the active frame expands and hands over to Approach; the canvas fades
  before it leaves the viewport.

Fallbacks: below 900px, and when WebGL is unavailable or reduced motion is on,
the room is a large horizontal snap gallery (mobile) or a stacked archive
(reduced motion), with the same copy and links.

### 04 Approach
A pinned, full-screen scene over one architectural image. Plan, Design,
Visualize, Deliver cross the screen as monumental words: each enters small from
depth, grows past the camera and gives way to the next, while the image drifts
at a slower rate. Descriptions enter with each word; the counter follows. Exit
dims the image into the Experience scene.

### 05 Experience
The walkthrough becomes the full-bleed centrepiece: poster first with a play
control, then the inline Drive player on desktop. It enters as a thin horizontal
light line that opens to full screen. Copy is minimal: title, one sentence,
tags, request link. Phones open the walkthrough in Drive (the player does not
scale below ~700px).

### 06 Contact
The closing composition: “Start with a conversation.” at full scale, contact
details and the client categories, then the oversized TODECOR wordmark rising
from the bottom edge. The chapter rail and Index remain the only chrome.

## Navigation

No conventional bar on the home. A fixed, minimal chrome:

- Wordmark top-left → top of the presentation.
- Chapter rail (01–06) on the right, with the active chapter marked; clicking a
  number moves to that scene.
- `Index` top-right opens a full-screen index: oversized chapter names with
  numbers, plus a small secondary row for the standalone pages (Services,
  Projects archive, About us). Escape/close returns; focus is trapped while
  open.
- A 1px progress line at the top edge.

All current destinations remain reachable. The existing site header continues
to appear on every other route, unchanged.

## Technology

- React 19 + Vite (existing), GSAP + ScrollTrigger + Lenis (existing).
- Three.js via `@react-three/fiber` and `three`, with `@react-three/drei` only
  for texture loading. The 3D room is a separate lazy-loaded chunk, mounted
  only near the projects chapter.
- Unlit textured planes, a dark fog and a CSS vignette for depth; no
  post-processing. DPR capped at 1.75; render only while the room is visible;
  pause when the tab is hidden.
- Textures are the existing Imgur images (CORS is open), requested at a medium
  size; preload when the chapter approaches, with a quiet loader.
- Scene transitions use GSAP timelines with transform/opacity/clip-path only.
  No layout-triggering properties in scrubbed timelines.
- Lenis and ScrollTrigger are initialised once, as now; every trigger cleans up.
- New code lives under `src/home/` so existing page components stay intact.
  `App.tsx` hides the current `SiteHeader` on `/` only and renders the home
  chrome inside the home route.

## Content

Existing copy and project data only. The studio, services, approach and contact
text may be shortened for the presentation but must not gain new claims. The
three projects keep their current facts, context and descriptions. The
Experience note stays honest (“For selected projects”).

## Performance and quality bar

- First load does not download Three.js; the 3D chunk loads near its chapter.
- No layout shift; all media reserves its box.
- 60fps desktop, smooth on a mid-range phone fallback (no WebGL).
- Lighthouse on the final live home: Accessibility, Best Practices and SEO 100.
- Keyboard: index, chapter rail, ring controls and all links reachable and
  visible on focus.
- Reduced motion: no pins, no scrub, no autoplay, no drag inertia; scenes simply
  succeed one another; the project room is a static archive.
- Verified at 320, 390, 768, 1024, 1440 and 1760.

## Left to the builder

Exact frame proportions, ring radius, camera easing, the wording of the short
transition labels, the loader treatment, and the type scale per scene. These
are composition decisions to be tuned in the browser, not specified here.

## Delivery

Develop in the repo on a branch; preview locally; keep the live site untouched
until the new home is approved. Then deploy through the existing GitHub Pages
workflow.
