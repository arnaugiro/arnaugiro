import { getContentByCategory } from "@/lib/content";
import SectionPreview from "@/components/SectionPreview";
import StoryCard from "@/components/StoryCard";
import PortfolioCard from "@/components/PortfolioCard";

export default function HomePage() {
  const stories = getContentByCategory("stories").slice(0, 3);
  const work = getContentByCategory("work").slice(0, 3);
  const projects = getContentByCategory("projects").slice(0, 3);

  return (
    <div>
      <section className="mb-16 mt-8">
        <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
          Mambo! I&apos;m Arnau Gir&oacute;.&nbsp;
        </h3>
        <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
          Product Leader building fintech in Africa.
        </h3>
        <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
          Expertise in B2B and API products.
        </h3>
        <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
          Led and scaled Product, Design and Data teams of 20+ people.
        </h3>
        <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
          Passionate about startups, crypto enthusiast and AI student.
        </h3>
      </section>

      <SectionPreview
        title="Stories"
        moreLink="/stories"
        accentColor="#e8488b"
      >
        <div className="[&>:first-child]:pt-0">
          {stories.map((story) => (
            <StoryCard
              key={story.slug}
              title={story.title}
              date={story.date}
              description={story.description}
              externalUrl={story.externalUrl}
              showDate={false}
            />
          ))}
        </div>
      </SectionPreview>

      <SectionPreview
        title="Work"
        moreLink="/work"
        accentColor="#43acf1"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {work.map((item) => (
            <PortfolioCard
              key={item.slug}
              title={item.title}
              thumbnail={item.thumbnail || ""}
              href={`/work/${item.slug}`}
            />
          ))}
        </div>
      </SectionPreview>

      <SectionPreview
        title="Projects"
        moreLink="/projects"
        accentColor="#f3e941"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((item) => (
            <PortfolioCard
              key={item.slug}
              title={item.title}
              thumbnail={item.thumbnail || ""}
              href={`/projects/${item.slug}`}
            />
          ))}
        </div>
      </SectionPreview>
    </div>
  );
}
