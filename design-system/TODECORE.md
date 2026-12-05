# TODECORE Studio — Design Direction v0.1

## Idea

TODECORE means “to the core.” The site is built around the idea that architecture is
not a surface treatment: it is a sequence of exact decisions that resolves into space,
light, and material.

The visual world is a dark gallery. Architectural images are treated as exhibits;
typography behaves like a wall text enlarged to the scale of the building. The site
should feel quiet, precise, and physically large — not like a marketing template.

## Design principles

1. **One dominant image per scene.** Every section has one clear focal point.
2. **Scale creates hierarchy.** Headlines are architectural, not conventional web type.
3. **Darkness is a material.** Near-black grounds make the architecture and warm stone
   tones carry the emotion. No gradients as decoration.
4. **Depth is real.** Parallax is used to separate image, type, and UI — never as a gimmick.
5. **Motion is punctuation.** A few orchestrated moments matter more than animation on
   every element. All motion has a reduced-motion equivalent.
6. **Credibility over claims.** Project credits, scope, and academic/independent context
   are explicitly labelled. No invented history, clients, or statistics.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#080807` | Primary background; deep, slightly warm black |
| `--charcoal` | `#11110F` | Alternate section ground |
| `--surface` | `#181714` | Elevated surfaces / image mats |
| `--white` | `#F2F0EB` | Primary type |
| `--sand` | `#C7BEAD` | Secondary type, warm stone accents |
| `--muted` | `#8E8A81` | Captions, metadata |
| `--line` | `rgba(242,240,235,0.16)` | Hairlines and borders |
| `--signal` | `#B4552D` | Rare material accent: active dot, focus detail |
| `--glass` | `rgba(17,17,15,0.58)` | Nav / floating panels, with backdrop blur |

No purple, pink, neon, or decorative gradients. Image scrims use black at low opacity.

## Typography

One family: **Lexend Variable** (Google Fonts, OFL, self-hosted via Fontsource).

| Role | Size | Weight | Tracking | Leading |
|---|---|---|---|---|
| Hero display | `clamp(3.8rem, 10.4vw, 12rem)` | 500 | `-0.055em` | 0.86 |
| Section display | `clamp(3rem, 7.2vw, 8.4rem)` | 500 | `-0.045em` | 0.9 |
| Project title | `clamp(2.5rem, 5.2vw, 5.6rem)` | 500 | `-0.04em` | 0.92 |
| Body large | `clamp(1.1rem, 1.35vw, 1.35rem)` | 300 | `-0.01em` | 1.55 |
| Body | `1rem` | 300/400 | `0` | 1.65 |
| Metadata | `0.72rem` | 400/500 | `0.08em` | 1.4 |

Sentence case for almost everything. Uppercase is reserved for the wordmark and
short technical labels, never used as a decorative eyebrow on every section.

## Grid & spacing

- Full-bleed sections, `--gutter` = `clamp(1.25rem, 5vw, 6rem)`.
- 12-column conceptual grid; content usually occupies 6–8 columns.
- Generous vertical rhythm: `--section-space` = `clamp(7rem, 14vw, 14rem)`.
- Square corners. Images and panels are cut, not rounded.
- Text measure capped at 62–72 characters for body copy.

## Components

- **Navigation:** fixed, transparent at rest; glass surface after scrolling. Wordmark left,
  five text links, contact CTA right. Mobile: full-screen dark menu with oversized links.
- **Hero:** full-viewport image stage, manual slideshow with auto-advance and pause control,
  huge statement bottom-left, project caption + index bottom-right, scroll cue.
- **Project panels:** horizontal pinned gallery on desktop with scroll-linked movement,
  inner-image parallax, glass metadata panel. Vertical stack on mobile and reduced motion.
- **Capability rows:** typographic rows with hairlines, not cards. Hover/focus reveals a
  related image in the adjacent column.
- **Approach:** pinned full-screen scene with a changing stage narrative and a thin progress
  rail; static sequence on mobile and reduced motion.
- **Experience:** framed real-time capture with a restrained technical annotation, clearly
  secondary to the architecture/interiors identity.
- **Contact:** oversized invitation, email, location/time zone, studio wordmark cut by the
  bottom edge.

## Motion language

- Easing: `power3.out` for entrances, `power2.inOut` for scrubbed movement.
- Durations: 0.6–1.1s for reveals; scrubbed scenes follow scroll with a small `scrub` value.
- Depth: background image moves 6–12%, foreground type 2–4%, UI at rest.
- One entrance per scene, triggered once. No loops except the hero slideshow (with pause).
- Reduced motion: no Lenis, no pinning, no parallax, no auto-slideshow; all content is
  rendered in its final readable state.

## Section order

1. Hero — full-screen architectural identity, slideshow, minimal chrome
2. Studio — 3D word ring that spins through the statement; the period grows into Services
3. Services — pinned stage; Architecture, then Interiors wiped over it
4. Projects — editorial three-column index; hover reveals the image, activation opens the project story; each opens a case study
5. Approach — pinned scene, Plan → Design → Visualize → Deliver
6. Experience — full-bleed TODECORE Experience walkthrough
7. Contact + footer — invitation, studio details, final wordmark

The home has no header bar; the wordmark, chapter rail and Index overlay are its
navigation. The former logo → quote → hero opening is parked and not part of the current
order. Project case studies live at `/work/al-rashed`, `/work/marine-research-center` and
`/work/ab-residence`.

## Honest content rules

- Al-Rashed is described as a collaboration with DAK; scope is limited to what the
  portfolio states (exterior architecture, interior collaboration).
- Marine Research Center is marked as an academic project (Al-Wataniya Private University).
- AB Residence is marked as an independent interior commission.
- No client names, awards, project counts, years of experience, or statistics beyond what
  the source material supports.
