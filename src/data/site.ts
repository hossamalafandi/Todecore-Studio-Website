import type { RemoteImage } from "./image";
import { media } from "./media";

export type { RemoteImage } from "./image";

export type HeroSlide = {
  id: string;
  title: string;
  caption: string;
  image: RemoteImage;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  scope: string[];
  context: string;
  description: string;
  image: RemoteImage;
  gallery: RemoteImage[];
};

export type Capability = {
  id: string;
  title: string;
  description: string;
  scope: string[];
  image?: RemoteImage;
};

export type ApproachStage = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export const site = {
  name: "TODECORE",
  descriptor: "Studio for architecture and design",
  // PLACEHOLDER — replace with the studio's real email before launch.
  email: "hello@todecore.com",
  location: "Hama, Syria",
  timezone: "UTC+3",
  availability: "Working internationally",
};

export const heroSlides: HeroSlide[] = [
  {
    id: "marine",
    title: "Marine Research Center",
    caption: "Concept study / Latakia",
    image: media.heroMarine,
  },
  {
    id: "alrashed",
    title: "Al-Rashed",
    caption: "Built work / Riyadh",
    image: media.heroAlRashed,
  },
  {
    id: "ab",
    title: "AB Residence",
    caption: "Interior design / Hama",
    image: media.heroInterior,
  },
];

export const projects: Project[] = [
  {
    id: "al-rashed",
    index: "01",
    title: "Al-Rashed",
    subtitle: "Residential complex",
    location: "Riyadh, Saudi Arabia",
    year: "2024",
    scope: ["Architecture", "Interiors"],
    context: "Collaboration with DAK",
    description:
      "A residential complex of villas and apartments, developed as a repeated urban block. The exterior architecture and interior collaboration were carried from design through completion.",
    image: media.projectAlRashed,
    gallery: [
      media.studioDetail,
      media.heroAlRashed,
      media.approachScene,
      media.contactScene,
      media.servicesArchitecture,
    ],
  },
  {
    id: "marine-research-center",
    index: "02",
    title: "Marine Research Center",
    subtitle: "Adaptive reuse study",
    location: "Latakia, Syria",
    year: "2024",
    scope: ["Architecture", "Visualization"],
    context: "Academic project / Al-Wataniya Private University",
    description:
      "A study in extending the life of an existing marine research building: preserving the old structure and integrating it with a new architectural mass for research, exhibitions and public programs.",
    image: media.projectMarine,
    gallery: [media.heroMarine],
  },
  {
    id: "ab-residence",
    index: "03",
    title: "AB Residence",
    subtitle: "Apartment interior",
    location: "Hama, Syria",
    year: "2026",
    scope: ["Interiors"],
    context: "Independent commission",
    description:
      "A 150 m² apartment organized around warm materials, controlled light and practical storage. The interior was developed as a single material and spatial language across living, kitchen and private rooms.",
    image: media.projectAB,
    gallery: [media.heroInterior, media.servicesInteriors, media.experiencePoster],
  },
];

export const primaryCapabilities: Capability[] = [
  {
    id: "architecture",
    title: "Architecture",
    description:
      "Buildings developed from the first spatial idea through planning, envelope, materials and technical resolution.",
    scope: [
      "Concept and feasibility",
      "Schematic and detailed design",
      "Facade and material development",
      "Construction documentation",
    ],
    image: media.servicesArchitecture,
  },
  {
    id: "interiors",
    title: "Interiors",
    description:
      "Interior architecture that continues the logic of the building: plan, light, joinery, texture and furniture resolved together rather than applied as a layer.",
    scope: [
      "Spatial planning and layouts",
      "Material and finish palettes",
      "Joinery and lighting design",
      "Furniture and styling direction",
    ],
    image: media.servicesInteriors,
  },
];

// Used on the standalone Services page. The block itself is not on the home
// page; the copy is kept here as the single source.
export const supportCapabilities = [
  {
    index: "03",
    title: "3D Visualization",
    description:
      "Architectural and interior renders developed alongside the design, not after it, used to test light, material and atmosphere before decisions are fixed.",
    scope: [
      "Architectural renders",
      "Interior visuals",
      "Material and light studies",
    ],
  },
  {
    index: "04",
    title: "Technical Drawings",
    description:
      "Coordinated architectural drawings, details and documentation prepared to carry a design into construction and align consultants on site.",
    scope: [
      "Coordinated drawing sets",
      "Details and documentation",
      "Consultant coordination",
    ],
  },
  {
    index: "05",
    title: "Site & Supervision",
    description:
      "Site-related design and supervision support where the project scope requires it, protecting the intent of the design through execution.",
    scope: ["Site design support", "Execution review", "Design intent"],
  },
] as const;

export const approachStages: ApproachStage[] = [
  {
    id: "plan",
    index: "01",
    title: "Plan",
    description:
      "Brief, site and budget are turned into a clear programme: areas, constraints and the approval route, tested before design begins.",
  },
  {
    id: "design",
    index: "02",
    title: "Design",
    description:
      "Concept, spatial layout and material direction developed in plan and section, with the building envelope and interiors resolved together.",
  },
  {
    id: "visualize",
    index: "03",
    title: "Visualize",
    description:
      "Renders, walkthroughs and material studies developed alongside the design, used to test light and atmosphere and approve decisions before they are fixed.",
  },
  {
    id: "deliver",
    index: "04",
    title: "Deliver",
    description:
      "Coordinated drawings, details and specifications for construction, with consultant coordination and site review where the scope requires it.",
  },
];

export const experience = {
  eyebrow: "05 / TODECORE Experience",
  title: "Walk the building before it exists.",
  description:
    "A real-time architectural presentation in Unreal Engine: walk the space, test materials and review dimensions before construction begins.",
  tags: ["Real-time", "Unreal Engine", "Interactive"],
  note: "For selected projects.",
};

export const navigation = [
  { label: "Studio", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "About us", to: "/about" },
  { label: "Contact", to: "/#contact" },
];
