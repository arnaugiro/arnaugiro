import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/sections";
import ItemList from "@/components/ItemList";
import { getListItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Concrete speakers, art made with obsolete tech, small apps, and whatever comes next.",
  openGraph: { title: "Projects – Arnau Giró", description: "Concrete speakers, art made with obsolete tech, small apps, and whatever comes next.", images: SHARE_IMAGE },
};

export default function Page() {
  return (
    <div className="in is-projects">
      <h1 className="title">Projects</h1>
      <ItemList section="projects" items={getListItems("projects")} place="/projects" />
    </div>
  );
}
