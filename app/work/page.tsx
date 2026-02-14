import { Metadata } from "next";
import { getContentByCategory } from "@/lib/content";
import PortfolioCard from "@/components/PortfolioCard";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Product work portfolio by Arnau Giró. Scaling APIs, launching platforms, and building fintech products across Africa and Europe.",
  openGraph: {
    title: "Work – Arnau Giró",
    description:
      "Product work portfolio: scaling APIs, launching platforms, and building fintech products.",
  },
};

export default function WorkPage() {
  const work = getContentByCategory("work");

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-0 mb-8">
        <div className="md:w-[15%] shrink-0">
          <div
            className="section-divider"
            style={{ backgroundColor: "#43acf1" }}
          />
          <h3
            className="font-normal font-[family-name:var(--font-slab)]"
            style={{ color: "#43acf1", fontSize: "24px" }}
          >
            Work
          </h3>
        </div>
        <div className="md:w-[85%]">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {work.map((item) => (
              <PortfolioCard
                key={item.slug}
                title={item.title}
                thumbnail={item.thumbnail || ""}
                href={`/work/${item.slug}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
