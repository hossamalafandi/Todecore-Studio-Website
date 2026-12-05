export type Chapter = {
  id: string;
  index: string;
  label: string;
};

export const chapters: Chapter[] = [
  { id: "studio", index: "01", label: "Studio" },
  { id: "services", index: "02", label: "Services" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "approach", index: "04", label: "Approach" },
  { id: "experience", index: "05", label: "Experience" },
  { id: "contact", index: "06", label: "Contact" },
];
