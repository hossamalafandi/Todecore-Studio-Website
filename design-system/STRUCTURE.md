# TODECORE — Final Site Structure

Status: scope confirmed. Home archive + three project case studies; contact stays a real
email link. Layout work starts once the case-study copy and image sets are supplied.

## Principle

The homepage is the studio's film: one continuous, scroll-driven narrative with five
numbered movements after the opening. Depth lives on project pages, not in more homepage
sections. Reference material — project facts, credits, galleries — belongs on its own
page.

The opening (quote → hero) is finished. Everything after it should feel like the same
site, not a set of independent blocks.

## Sitemap

Recommended launch structure:

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Home — the five-movement narrative | exists |
| `/work/al-rashed` | Al-Rashed case study | to build |
| `/work/marine-research-center` | Marine Research Center case study | to build |
| `/work/ab-residence` | AB Residence case study | to build |
| `404` | Not found | to build |

Confirmed: the three case-study pages are part of this build; enquiries stay a `mailto:`
link to the studio's real address (no form/backend).

Deliberately **not** in the launch build:

- `/work` index page. The home archive already contains all three projects. Add a full
  index only when the archive grows past what the home can show (5+ projects).
- `/studio`, `/capabilities`, `/approach` pages. Capabilities and Approach are brand
  narrative and belong on the home. The studio story now lives in the hero aside and
  Capabilities, so a separate Studio page is out of scope for this build.
- `/contact` page. Contact is a closing section; a dedicated page only makes sense with a
  real form.
- Blog/journal, CMS, multi-language, client login, e-commerce, live 3D viewer.

## Home sequence

| # | Section | Job | Current state | Structural notes |
| --- | --- | --- | --- | --- |
| 00 | Opening | Logo → quote → hero reveal | done | keep as is |
| 01 | Selected Work | Proof through three projects | built | panels are not clickable yet; label normalized to “01 / Work” |
| 02 | Capabilities | Architecture + Interiors, plus support | built | strong; keep “Experience” out of the core list; “Technical practice” note removed |
| 03 | Approach | Listen → Define → Resolve → Deliver | built | pinned scene works; mobile fallback static |
| 04 | TODECORE Experience | Secondary, real-time capability | built | keep subordinate to architecture |
| 05 | Contact | Start a conversation | built | placeholder email |
| — | Footer | Wordmark + legal | built | fine |

The Studio section was removed: it repeated the hero aside and Capabilities, so the home
now moves from the hero straight into work. The old component is parked, not mounted.

### Structural fixes that follow from this

1. **Make the archive the entry to the work.** Each panel should link to its case study.
   At launch this is the only route into project depth.
2. **Remove the false affordance.** “Request the full index” currently goes to contact.
   Either point it at a real index later, or change it to “Discuss a project”.
3. **Give the horizontal gallery a proper ending.** The last panel needs a short dwell /
   end state instead of stopping abruptly (known limitation).
4. **Keep the hero atmospheric.** The hero slideshow stays a mood piece; project names
   link to the work section, not directly to detail pages.

## Project case-study template

One page per project, same rhythm for all three:

1. **Header state** — fixed nav visible from load; transparent over the project hero,
   filled after scrolling.
2. **Title block** — project number, title, subtitle, one-line context.
3. **Hero image** — full-bleed, with the fact strip beneath.
4. **Facts** — location, year, scope, context/credit, status (built / academic /
   independent / collaboration). Honest labels, as on the home.
5. **Brief → Response** — two short blocks, 80–150 words each. What the question was and
   what the design did. This is the minimum that makes a case study worth opening.
6. **Gallery** — 3–8 images with short captions. Drawings or process images only if they
   exist and are presentable.
7. **Credits** — collaborators, academic supervisor if relevant, photography credit.
8. **Next project** — loop to the next case study, then contact.
9. **Footer** — shared.

Motion on detail pages stays restrained: line masks, image reveals, no pinned horizontal
galleries. The homepage keeps the cinematic set pieces.

## Navigation and links

Header: Work / Capabilities / Approach / Experience / Contact.

| Context | Behaviour |
| --- | --- |
| On `/` | in-page anchors (`#work`, `#capabilities`, …) with active-section state |
| On a project page | logo → `/`; section links → `/#work`, `/#capabilities`, … |
| “Start a project” | → `/#contact` (or `mailto:` if the form stays out of scope) |
| Archive panel | → `/work/<slug>` |
| “Request the full index” | removed or replaced until a `/work` index exists |
| Back to top | → `/` on project pages, `#top` on home |

The header mount animation belongs to the home opening only. On project pages the header
is present immediately; its transparent → filled state is driven by scroll position.

## Content model

Extend `src/data/site.ts` (or split into `projects.ts`) with the fields the detail pages
need:

- `slug`, `title`, `subtitle`, `index`
- `location`, `year`, `scope[]`, `status`, `context`
- `description` (short, home)
- `brief`, `response` (case-study copy)
- `gallery[]` (image + caption + optional ratio)
- `credits[]`
- `hero` and `next` (slug)

Site settings to finalize:

- real studio email
- real domain (canonical, OG, JSON-LD)
- final Experience video host
- optional social links / phone — only if the studio wants them

## Build phases

1. **Confirm scope** — case studies yes/no, contact form yes/no, archive index yes/no.
2. **Routing + project template** — add routing and SPA fallback; build one template and
   populate the three projects with existing facts and imagery.
3. **Link the archive** — panels become links; replace the false “full index” affordance;
   normalize section labels.
4. **Cross-page header** — home anchors vs project-page links; 404; back-to-top.
5. **Home refinement** — archive ending, mobile fallbacks, copy consistency.
6. **Content and SEO** — real email/domain, per-page metadata and OG images, JSON-LD,
   prerender for the project pages.
7. **QA** — reduced motion, 320/390/768/1024/1440/1760 widths, Lighthouse + axe, no
   layout shift at the docked header.

## Asset readiness for case studies

Every project needs a title block, facts, brief → response, and a gallery. Current media
in `src/data/media.ts` only supports a thin first pass:

| Project | Usable images now | Gallery gap |
| --- | --- | --- |
| Al-Rashed | hero, aerial, facade detail, approach aerial, street view, daylight facade | close to enough; confirm credits/copy |
| Marine Research Center | hero, aerial approach | needs 3–6 more approved images or drawings |
| AB Residence | hero interior, living room, reception, Experience poster | needs 2–4 more interiors/details |

Text needed per project: one short “brief” paragraph (the question), one “response”
paragraph (what the design did), and credits. Do not invent design intent; supply or
approve the wording.

## What I need from you before the case-study build

- [ ] Real studio email and production domain
- [ ] Approved brief/response copy for Al-Rashed, Marine Research Center, AB Residence
- [ ] Credits wording (DAK collaboration, university credit, AB confidentiality)
- [ ] Additional gallery images per project, uploaded to Imgur (or another host)
- [ ] Final Experience video host and poster frame
- [ ] Confirmation that English only is correct for this build

If the copy is not ready, the routing and template can be scaffolded against the current
homepage descriptions and filled in later; the galleries will stay at one image until the
approved sets arrive.

