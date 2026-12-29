import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/sections";
import AboutParts from "@/components/AboutParts";
import Social from "@/components/Social";

const description =
  "From Barcelona to Nairobi, and from shop assistant to founder. Where I have lived, what I have worked as, and what I do for fun.";

export const metadata: Metadata = {
  title: "About me",
  description,
  openGraph: { title: "About Arnau Giró", description, images: SHARE_IMAGE },
};

export default function Page() {
  return (
    <article className="in is-about">
      <div className="head">
        <h1 className="title">About me</h1>
        <Social />
      </div>
      <AboutParts />
    </article>
  );
}
