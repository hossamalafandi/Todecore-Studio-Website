# TODECORE — Final Site Structure

Status: implemented. The home follows the new order; the three project case studies and
the 404 page are live. The old quote/logo opening is parked, not mounted.

## Principle

The homepage is the studio's film: one continuous, scroll-driven narrative with six
numbered sections after the hero. Depth lives on project pages, not in more homepage
sections. Reference material — project facts, credits, galleries — belongs on its own
page.

The hero is the first thing on load. The former quote → hero opening is preserved in code
but parked; it can be revived later.

## Sitemap

Recommended launch structure:

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Home — the immersive six-chapter presentation | exists |
| `/studio` | Studio page — practice, copy, three disciplines | exists |
| `/services` | Services page — core disciplines + technical services | exists |
| `/projects` | Projects page — the complete archive, vertical index | exists |
| `/about` | About us — four-stage method + TODECORE Experience | exists |
| `/work/al-rashed` | Al-Rashed case study | exists |
| `/work/marine-research-center` | Marine Research Center case study | exists |
| `/work/ab-residence` | AB Residence case study | exists |
| `404` | Not found | exists |

Header navigation is page-based: Studio / Services / Projects / About us / Contact. It is
rendered on non-home routes only; the home has its own fixed chrome and Index. The pages
keep their mastheads and content and do not render the home scenes.

Confirmed: the three case-study pages are part of this build; enquiries stay a `mailto:`
link to the studio's real address (no form/backend).

Deliberately **not** in the launch build:

- `/work` index page. `/projects` already contains the full archive.
- `/contact` page. Contact is a closing section; a dedicated page only makes sense with a
  real form.
- Blog/journal, CMS, multi-language, client login, e-commerce, live 3D viewer.

## Home sequence

| # | Section | Job | Current state | Structural notes |
| --- | --- | --- | --- | --- |
| 00 | Hero | Full-screen identity and introduction | built | slideshow, parallax, minimal chrome; quote intro parked |
| 01 | Studio | Who TODECORE is, philosophy | built | 3D word ring spins with scroll; period grows into Services |
| 02 | Services | Architecture + Interiors | built | pinned stage; Interiors wipes over Architecture |
| 03 | Projects | Proof through three projects | built | full-screen editorial three-column index; hover/focus reveals the image, activation opens a full-screen story |
| 04 | Our Approach | Plan → Design → Visualize → Deliver | built | pinned stages; counter follows; static stack on mobile |
| 05 | TODECORE Experience | Secondary, real-time capability | built | full-bleed poster/player; keep subordinate to architecture |
| 06 | Contact | Start a conversation | built | full-screen type over a night image; placeholder email |
| — | Footer | Wordmark + legal | built | fine |

The Studio section carries the studio position and philosophy. The former opening quote is
parked in `Opening.tsx` / `Intro.tsx` and not mounted. The large facade image, the founder
block and the facts row were removed at the user's request.

### Remaining structural work

1. **Approve the immersive home.** It is on the `immersive-home` branch; merge to `main`
   only after the user signs off, then verify the live GitHub Pages build.
2. **Replace the placeholder email/domain** before a real launch.
3. **Add case-study depth** when approved project texts and additional imagery exist;
   the current pages intentionally reuse the home facts and archive imagery.

## Project case-study template

One page per project, same rhythm for all three:

1. **Header state** — fixed nav visible from load; transparent over the project hero,
   filled after scrolling.
2. **Title block** — project number, title, subtitle, one-line context.
3. **Hero image** — full-bleed, with the fact strip beneath.
4. **Facts** — location, year, scope, context/credit, status (built / academic /
   independent / collaboration). Honest labels, as on the home.
5. **Overview** — the existing project description, set as the main statement. No
   invented brief/response copy.
6. **Gallery** — existing archive images for that project, with short captions where
   factual. Drawings or process images only if they exist and are presentable.
7. **Credits** — the project context (collaboration, academic credit, independent
   commission) plus TODECORE Studio.
8. **Next project** — loop to the next case study, then contact.
9. **Footer** — shared.

Motion on detail pages stays restrained: line masks, image reveals, no pinned horizontal
galleries. The homepage keeps the cinematic set pieces.

## Navigation and links

Home: no header bar. The fixed chrome carries the wordmark, chapter rail and an Index
overlay (chapters + the standalone page links + contact). On non-home routes the old
header is shown: Studio / Services / Projects / About us / Contact. Studio is the
homepage; Services, Projects and About us are their own pages; Contact is a home anchor.

| Context | Behaviour |
| --- | --- |
| On `/` | chrome rail → chapters; Index → chapters and pages; wordmark → top |
| On a page | nav highlights the current route; the logo → `/` |
| “Start a project” | → `#contact` on home, `/#contact` from other pages |
| Project panel | → `/work/<slug>` |
| “Discuss a project” | → `#contact` on home, `/#contact` from `/projects` |
| “All projects” | → `/projects` |
| Back to top | → `#top` on home, smooth top elsewhere |

The header appears on non-home routes only and fills as soon as the page scrolls. The home
has its own chrome, always present.

## Content model

`src/data/site.ts` currently holds everything the case studies need:

- `id` (used as the `/work/<slug>` slug), `index`, `title`, `subtitle`
- `location`, `year`, `scope[]`, `context`
- `description` (used on the home and the case-study overview)
- `image` (case-study hero) and `gallery[]` (existing archive images)

There is intentionally no founder/personal block. Do not add one unless asked.

Site settings to finalize:

- real studio email
- real domain (canonical, OG, JSON-LD)
- final Experience video host
- optional social links / phone — only if the studio wants them

## Build phases

1. **Confirm scope** — done: case studies yes, contact stays `mailto:`, archive lives on
   `/projects`.
2. **Routing + project template** — done: `/work/<slug>`, `404.html` fallback, shared
   template populated from existing facts and imagery.
3. **Link the archive** — done: panels are links; the false “full index” link is gone;
   labels normalized to Studio / Services / Projects.
4. **Header pages** — done: Studio / Services / Projects / About us are real pages with
   their own content, not home anchors; 404 and back-to-top still work.
5. **Home refinement** — remaining: archive ending/dwell, final mobile review.
6. **Content and SEO** — pending: real email/domain, per-page metadata and OG images,
   prerender for project pages.
7. **QA** — pending for the new routes: 320/390/768/1024/1440/1760 widths, Lighthouse +
   axe, reduced motion, no layout shift at the docked header.

## Asset readiness for case studies

Every project has a title block, facts, overview and gallery. Current media in
`src/data/media.ts` supports a first pass:

| Project | Usable images now | Gallery gap |
| --- | --- | --- |
| Al-Rashed | hero, aerial, facade detail, approach aerial, street view, daylight facade | close to enough; confirm credits/copy |
| Marine Research Center | hero, aerial approach | needs 3–6 more approved images or drawings |
| AB Residence | hero interior, living room, reception, Experience poster | needs 2–4 more interiors/details |

Text needed per project: one short “brief” paragraph (the question), one “response”
paragraph (what the design did), and credits. Do not invent design intent; supply or
approve the wording.

## Remaining case-study content

The pages are live with the existing facts, descriptions and archive images. To deepen
them later:

- [ ] Real studio email and production domain
- [ ] Approved brief/response copy for Al-Rashed, Marine Research Center, AB Residence
- [ ] Credits wording (DAK collaboration, university credit, AB confidentiality)
- [ ] Additional gallery images per project, uploaded to Imgur (or another host)
- [ ] Final Experience video host and poster frame
- [ ] Confirmation that English only is correct for this build

Do not invent design intent or credits; the current pages intentionally stop at the
existing project descriptions.

