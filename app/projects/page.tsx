import { Metadata } from "next";
import { getContentByCategory } from "@/lib/content";
import PortfolioCard from "@/components/PortfolioCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Side projects by Arnau Giró: concrete speakers, tech art, NFT collections, and sports platforms.",
  openGraph: {
    title: "Projects – Arnau Giró",
    description:
      "Side projects: concrete speakers, tech art, NFT collections, and sports platforms.",
  },
};

export default function ProjectsPage() {
  const projects = getContentByCategory("projects");

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-0 mb-8">
        <div className="md:w-[15%] shrink-0">
          <div
            className="section-divider"
            style={{ backgroundColor: "#f3e941" }}
          />
          <h3
            className="font-normal font-[family-name:var(--font-slab)]"
            style={{ color: "#f3e941", fontSize: "24px" }}
          >
            Projects
          </h3>
        </div>
        <div className="md:w-[85%]">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {projects.map((item) => (
              <PortfolioCard
                key={item.slug}
                title={item.title}
                thumbnail={item.thumbnail || ""}
                href={`/projects/${item.slug}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
