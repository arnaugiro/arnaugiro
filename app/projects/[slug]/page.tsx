import { Metadata } from "next";
import Image from "next/image";
import { getContentBySlug, getAllSlugs } from "@/lib/content";
import MDXContent from "@/components/MDXContent";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs("projects");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getContentBySlug("projects", slug);
  if (!item) return {};

  const description = item.content.slice(0, 160).replace(/[#*\n]+/g, " ").trim();

  return {
    title: item.title,
    description,
    openGraph: {
      title: `${item.title} – Arnau Giró`,
      description,
      type: "article",
      ...(item.thumbnail && { images: [{ url: item.thumbnail }] }),
    },
  };
}

/**
 * Split MDX content into sections by ## headings.
 * Returns an array of { heading?: string, body: string } objects.
 * The first element is the intro (no heading) if text exists before any ##.
 */
function splitContentIntoSections(
  content: string
): { heading?: string; body: string }[] {
  const sections: { heading?: string; body: string }[] = [];
  const parts = content.split(/^## /m);

  const intro = parts[0].trim();
  if (intro) {
    sections.push({ body: intro });
  }

  for (let i = 1; i < parts.length; i++) {
    const lines = parts[i].split("\n");
    const heading = lines[0].trim();
    const body = lines.slice(1).join("\n").trim();
    sections.push({ heading, body });
  }

  return sections;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getContentBySlug("projects", slug);

  if (!item) notFound();

  const sections = splitContentIntoSections(item.content);
  const images = item.images || [];

  return (
    <article>
      {/* Header: logo + title */}
      <div className="flex items-center gap-3 mb-4">
        {item.thumbnail && (
          <Image
            src={item.thumbnail}
            alt={item.title}
            width={120}
            height={40}
            className="object-contain h-10 w-auto shrink-0"
          />
        )}
        <h1 className="text-4xl font-bold">{item.title}</h1>
      </div>

      {/* Website link + year */}
      {(item.website || item.year) && (
        <p className="text-sm mb-8" style={{ color: "#999" }}>
          {item.website && (
            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {item.website.replace(/https?:\/\//, "")}
            </a>
          )}
          {item.website && item.year && " \u00B7 "}
          {item.year}
        </p>
      )}

      {/* Zigzag sections */}
      <div>
        {sections.map((section, i) => {
          const image = images[i];
          const isEven = i % 2 === 0;
          const isLast = i === sections.length - 1;

          return (
            <div key={i}>
              <div
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                  !isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Image side */}
                {image && (
                  <div className="w-full md:w-1/2 shrink-0">
                    <Image
                      src={image}
                      alt={section.heading || `${item.title} - ${i + 1}`}
                      width={800}
                      height={600}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Text side */}
                <div className={`w-full ${image ? "md:w-1/2" : ""}`}>
                  {section.heading && (
                    <h2 className="text-2xl font-bold mb-4">
                      {section.heading}
                    </h2>
                  )}
                  {section.body && (
                    <div className="text-base" style={{ color: "#1a1a1a" }}>
                      <MDXContent source={section.body} />
                    </div>
                  )}
                </div>
              </div>

              {/* Divider between rows */}
              {!isLast && (
                <div className="border-b border-gray-100 my-12" />
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
}
