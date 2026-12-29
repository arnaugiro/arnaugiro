import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/sections";
import ItemList from "@/components/ItemList";
import { getListItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Product work in fintech and digital talent: AZA Finance, Bandit, and Nubelo.",
  openGraph: { title: "Work – Arnau Giró", description: "Product work in fintech and digital talent: AZA Finance, Bandit, and Nubelo.", images: SHARE_IMAGE },
};

export default function Page() {
  return (
    <div className="in is-work">
      <h1 className="title">Work</h1>
      <ItemList section="work" items={getListItems("work")} place="/work" />
    </div>
  );
}
