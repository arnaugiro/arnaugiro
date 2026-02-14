import { Metadata } from "next";
import { getContentByCategory } from "@/lib/content";
import StoryCard from "@/components/StoryCard";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Articles and insights on product management, scaling teams, and building fintech products in Africa by Arnau Giró.",
  openGraph: {
    title: "Stories – Arnau Giró",
    description:
      "Articles and insights on product management, scaling teams, and building fintech products in Africa.",
  },
};

export default function StoriesPage() {
  const stories = getContentByCategory("stories");

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-0 mb-8">
        <div className="md:w-[15%] shrink-0">
          <div
            className="section-divider"
            style={{ backgroundColor: "#e8488b" }}
          />
          <h3
            className="font-normal font-[family-name:var(--font-slab)]"
            style={{ color: "#e8488b", fontSize: "24px" }}
          >
            Stories
          </h3>
        </div>
        <div className="md:w-[85%] [&>:first-child]:pt-0">
          {stories.map((story) => (
            <StoryCard
              key={story.slug}
              title={story.title}
              date={story.date}
              description={story.description}
              externalUrl={story.externalUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
