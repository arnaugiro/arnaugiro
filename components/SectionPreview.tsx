import Link from "next/link";

interface SectionPreviewProps {
  title: string;
  moreLink: string;
  accentColor: string;
  children: React.ReactNode;
}

export default function SectionPreview({
  title,
  moreLink,
  accentColor,
  children,
}: SectionPreviewProps) {
  return (
    <section className="mb-16">
      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-0">
        {/* Left column: divider + title */}
        <div className="md:w-[15%] shrink-0">
          <div
            className="section-divider"
            style={{ backgroundColor: accentColor }}
          />
          <Link
            href={moreLink}
            style={{ color: accentColor }}
          >
            <h3
              className="font-normal font-[family-name:var(--font-slab)]"
              style={{ fontSize: "28px" }}
            >
              {title}
            </h3>
          </Link>
        </div>

        {/* Right column: content */}
        <div className="md:w-[85%]">
          {children}
        </div>
      </div>
    </section>
  );
}
