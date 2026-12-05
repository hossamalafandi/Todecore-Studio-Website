import type { ApproachStage } from "../../data/site";

/**
 * Home-only copy. Kept out of `data/site.ts` so the immersive home can use a
 * tighter voice without changing the standalone pages, which share that file.
 */
export const homeApproachStages: ApproachStage[] = [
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

export const homeExperience = {
  eyebrow: "05 / TODECORE Experience",
  title: "Walk the building before it exists.",
  description:
    "A real-time architectural presentation in Unreal Engine: walk the space, test materials and review dimensions before construction begins.",
  tags: ["Real-time", "Unreal Engine", "Interactive"],
  note: "For selected projects.",
};

export const homeDemo = {
  url: "https://todecore.systeme.io/c825b03e",
  kicker: "Architectural interactive tool / demo",
  title: "Take the walkthrough into your own hands.",
  note: "Complete the short form to unlock the download.",
};
