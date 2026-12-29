import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/sections";
import ItemList from "@/components/ItemList";
import { getListItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Stories",
  description: "Articles by Arnau Giró about product, teams, and working with AI.",
  openGraph: { title: "Stories – Arnau Giró", description: "Articles by Arnau Giró about product, teams, and working with AI.", images: SHARE_IMAGE },
};

export default function Page() {
  return (
    <div className="in is-stories">
      <h1 className="title">Stories</h1>
      <ItemList section="stories" items={getListItems("stories")} place="/stories" />
    </div>
  );
}
