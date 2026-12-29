import type { HomeSection } from "./sections";

/**
 * Remembers where the visitor was, so that going back from a project or a work
 * item returns to the same list, in the same place. Lives in memory only.
 */
export const nav = {
  previous: "", // path of the page before this one
  from: "", // path of the list where the item was opened
  section: "projects" as HomeSection, // section picked on the homepage
  y: 0, // scroll position of that list
};

/** True when the page before this one was a project or a work item. */
export const cameFromItem = () => nav.previous.split("/").length > 2;
