import { Metadata } from "next";
import Image from "next/image";
import { getContentBySlug, getAllSlugs } from "@/lib/content";
import MDXContent from "@/components/MDXContent";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs("work");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getContentBySlug("work", slug);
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

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getContentBySlug("work", slug);

  if (!item) notFound();

  return (
    <article>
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

      <p className="text-sm mb-8" style={{ color: "#999" }}>
        {item.company}
        {item.company && item.website && " \u00B7 "}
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
        {(item.company || item.website) && item.year && " \u00B7 "}
        {item.year}
      </p>

      <div className="text-base" style={{ color: "#1a1a1a" }}>
        <MDXContent source={item.content} />
      </div>

      {item.images && item.images.length > 0 && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {item.images.map((img, i) => (
            <div key={i} className="relative">
              <Image
                src={img}
                alt={`${item.title} - ${i + 1}`}
                width={800}
                height={600}
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
