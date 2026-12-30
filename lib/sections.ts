/** Sections made of texts in content/. Work and About are lists in the code. */
export type Section = "projects" | "stories";
export type HomeSection = Section | "work" | "about";

export const SECTIONS: { id: HomeSection; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "stories", label: "Stories" },
  { id: "about", label: "About" },
];

export const labelOf = (id: HomeSection) =>
  SECTIONS.find((s) => s.id === id)!.label;

/** Shown when someone shares a page that has no picture of its own. */
export const SHARE_IMAGE = "/opengraph-image.png";
