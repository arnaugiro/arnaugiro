import type { MetadataRoute } from "next";
import { getPages } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/projects",
    "/work",
    "/stories",
    "/about",
    ...getPages("projects").map(({ slug }) => `/projects/${slug}`),
    ...getPages("stories").map(({ slug }) => `/stories/${slug}`),
  ];
  return paths.map((path) => ({
    url: `https://arnaugiro.com${path}`,
    lastModified: new Date(),
  }));
}
