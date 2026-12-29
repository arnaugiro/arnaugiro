/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { getPages } from "@/lib/content";
import type { Section } from "@/lib/sections";
import Arrow from "./Arrow";
import BackLink from "./BackLink";
import MDXContent from "./MDXContent";

export type ItemProps = { params: Promise<{ slug: string }> };

export async function itemMetadata(
  section: Section,
  { params }: ItemProps
): Promise<Metadata> {
  const { slug } = await params;
  const item = getPages(section).find((page) => page.slug === slug)!;
  const description = item.content.split("\n\n")[0];
  return {
    title: item.title,
    description,
    openGraph: {
      title: `${item.title} – Arnau Giró`,
      description,
      type: "article",
      images: item.images.slice(0, 1).map(({ src }) => ({ url: src })),
    },
  };
}

/** The page of one project or one work item. */
export default async function ItemPage({
  section,
  params,
}: ItemProps & { section: Section }) {
  const { slug } = await params;
  const pages = getPages(section);
  const index = pages.findIndex((page) => page.slug === slug);
  const item = pages[index];
  const next = pages[(index + 1) % pages.length];

  return (
    <article className={`in is-${section}`}>
      <BackLink section={section} />
      <h1 className="big">{item.title}</h1>
      <p className="meta">{item.meta}</p>

      <div className="text">
        <MDXContent source={item.content} />
        {item.website && (
          <a className="out" href={item.website} target="_blank" rel="noopener">
            {item.website.replace("https://", "")} <Arrow to="out" />
          </a>
        )}
      </div>

      <div className="pictures">
        {item.images.map(({ src, wide, line }) => (
          <img
            key={src}
            src={src}
            alt={item.title}
            className={[wide && "wide", line && "line"].filter(Boolean).join(" ")}
          />
        ))}
      </div>

      <Link className="next" href={`/${section}/${next.slug}`}>
        <img className="th" src={next.thumbnail} alt="" />
        <span>
          <small>Next</small>
          <span className="name">
            <span>{next.title}</span>
          </span>
        </span>
      </Link>
    </article>
  );
}
