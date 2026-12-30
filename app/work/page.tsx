import type { Metadata } from "next";
import CompanyList from "@/components/CompanyList";
import { SHARE_IMAGE } from "@/lib/sections";

const description = "The companies I have worked with, from Nubelo to Dash.fi, and the products I built there.";

export const metadata: Metadata = {
  title: "Work",
  description,
  openGraph: { title: "Work – Arnau Giró", description, images: SHARE_IMAGE },
};

export default function Page() {
  return (
    <div className="in is-work">
      <h1 className="title">Work</h1>
      <CompanyList />
    </div>
  );
}
