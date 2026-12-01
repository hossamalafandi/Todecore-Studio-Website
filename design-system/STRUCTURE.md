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
| `/` | Home — the six-section narrative | exists |
| `/work/al-rashed` | Al-Rashed case study | exists |
| `/work/marine-research-center` | Marine Research Center case study | exists |
| `/work/ab-residence` | AB Residence case study | exists |
| `404` | Not found | exists |

Confirmed: the three case-study pages are part of this build; enquiries stay a `mailto:`
link to the studio's real address (no form/backend).

Deliberately **not** in the launch build:

- `/work` index page. The home archive already contains all three projects. Add a full
  index only when the archive grows past what the home can show (5+ projects).
- `/studio`, `/services`, `/approach` pages. They are home sections, not separate pages.
- `/contact` page. Contact is a closing section; a dedicated page only makes sense with a
  real form.
- Blog/journal, CMS, multi-language, client login, e-commerce, live 3D viewer.

## Home sequence

| # | Section | Job | Current state | Structural notes |
| --- | --- | --- | --- | --- |
| 00 | Hero | Full-screen identity and introduction | built | appears immediately; quote intro parked |
| 01 | Studio | Who TODECORE is, philosophy, founder | built | statement, copy, founder, facts (facade image removed) |
| 02 | Services | Architecture + Interiors, plus support | built | 3D visualization and technical services as support |
| 03 | Selected Projects | Proof through three projects | built | panels link to case studies |
| 04 | Our Approach | Listen → Define → Resolve → Deliver | built | pinned scene works; mobile fallback static |
| 05 | TODECORE Experience | Secondary, real-time capability | built | keep subordinate to architecture |
| 06 | Contact | Start a conversation | built | placeholder email |
| — | Footer | Wordmark + legal | built | fine |

The Studio section is active: it carries the studio position, philosophy, founder and
facts. The former opening quote is parked in `Opening.tsx` / `Intro.tsx` and not mounted.
The large facade image was removed at the user's request.

### Remaining structural work

1. **Give the horizontal gallery a proper ending.** The last panel needs a short dwell /
   end state instead of stopping abruptly (known limitation).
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

Header: Studio / Services / Projects / Approach / Experience / Contact.

| Context | Behaviour |
| --- | --- |
| On `/` | in-page anchors (`#studio`, `#services`, …) with active-section state |
| On a project page | logo → `/`; section links → `/#studio`, `/#services`, … |
| “Start a project” | → `/#contact` |
| Project panel | → `/work/<slug>` |
| “Discuss a project” | → `#contact` |
| Back to top | → `/` on project pages, `#top` on home |

The header is always mounted and transparent over the hero; it fills once the hero has
scrolled past the bar. On project pages the same header links back to home sections and
`ScrollManager` performs the hash scroll after the home mounts.

## Content model

`src/data/site.ts` currently holds everything the case studies need:

- `id` (used as the `/work/<slug>` slug), `index`, `title`, `subtitle`
- `location`, `year`, `scope[]`, `context`
- `description` (used on the home and the case-study overview)
- `image` (case-study hero) and `gallery[]` (existing archive images)
- `site.founder` — name and role

There is intentionally no invented `brief`/`response` copy or credits list yet. Add those
only when the studio supplies approved text and image sets.

Site settings to finalize:

- real studio email
- real domain (canonical, OG, JSON-LD)
- final Experience video host
- optional social links / phone — only if the studio wants them

## Build phases

1. **Confirm scope** — done: case studies yes, contact stays `mailto:`, no work index.
2. **Routing + project template** — done: `/work/<slug>`, `404.html` fallback, shared
   template populated from existing facts and imagery.
3. **Link the archive** — done: panels are links; the false “full index” link is gone;
   labels normalized to Studio / Services / Projects.
4. **Cross-page header** — done: home anchors vs project-page links, 404, back-to-top.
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

