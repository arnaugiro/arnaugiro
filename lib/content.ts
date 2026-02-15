import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");

export interface ContentItem {
  slug: string;
  title: string;
  date: string;
  description?: string;
  company?: string;
  website?: string;
  thumbnail?: string;
  images?: string[];
  category: string;
  year?: string;
  externalUrl?: string;
  content: string;
}

export function getContentByCategory(category: string): ContentItem[] {
  const dir = path.join(contentDirectory, category);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  const items = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const filePath = path.join(dir, filename);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || "",
      date: data.date || "",
      description: data.description || "",
      company: data.company || "",
      website: data.website || "",
      thumbnail: data.thumbnail || "",
      images: data.images || [],
      category,
      year: data.year || "",
      externalUrl: data.externalUrl || "",
      content,
    };
  });

  return items.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getContentBySlug(
  category: string,
  slug: string
): ContentItem | null {
  const filePath = path.join(contentDirectory, category, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || "",
    date: data.date || "",
    description: data.description || "",
    company: data.company || "",
    website: data.website || "",
    thumbnail: data.thumbnail || "",
    images: data.images || [],
    category,
    year: data.year || "",
    externalUrl: data.externalUrl || "",
    content,
  };
}

export function getAllSlugs(category: string): string[] {
  const dir = path.join(contentDirectory, category);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
