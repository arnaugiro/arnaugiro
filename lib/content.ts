import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Section } from "./sections";

const contentDirectory = path.join(process.cwd(), "content");

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

export interface ContentImage {
  src: string;
  wide?: boolean; // full width instead of half
  line?: boolean; // thin border, for screenshots with a white background
}

export interface ContentItem {
  slug: string;
  title: string;
  date: string; // sets the order; a year alone is fine
  meta: string; // small line under the title
  website: string;
  externalUrl: string;
  thumbnail: string;
  images: ContentImage[];
  soon: boolean; // shown in the list, without a page
  content: string;
}

/** What the lists need to know about an item. */
export type ListItem = Pick<
  ContentItem,
  "slug" | "title" | "thumbnail" | "externalUrl" | "soon"
> & { month?: string; year: string };

function read(section: Section, slug: string): ContentItem {
  const file = path.join(contentDirectory, section, `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    title: data.title || "",
    date: data.date || "",
    meta: data.meta || "",
    website: data.website || "",
    externalUrl: data.externalUrl || "",
    thumbnail: data.thumbnail || "",
    images: data.images || [],
    soon: Boolean(data.soon),
    content: content.trim(),
  };
}

/** All the items of a section, newest first. */
export function getItems(section: Section): ContentItem[] {
  return fs
    .readdirSync(path.join(contentDirectory, section))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => read(section, file.replace(/\.mdx$/, "")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The items that have their own page here. */
export const getPages = (section: Section) =>
  getItems(section).filter((item) => !item.soon && !item.externalUrl);

export const getListItems = (section: Section): ListItem[] =>
  getItems(section).map(
    ({ slug, title, thumbnail, externalUrl, soon, date }) => ({
      slug,
      title,
      thumbnail,
      externalUrl,
      soon,
      month: MONTHS[Number(date.slice(5, 7)) - 1],
      year: date.slice(0, 4),
    })
  );
