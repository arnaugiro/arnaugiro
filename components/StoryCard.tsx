interface StoryCardProps {
  title: string;
  date: string;
  description?: string;
  externalUrl?: string;
  showDate?: boolean;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export default function StoryCard({
  title,
  date,
  description,
  externalUrl,
  showDate = true,
}: StoryCardProps) {
  return (
    <div className="py-3">
      {showDate && (
        <p className="text-sm mb-1 font-[family-name:var(--font-body)]" style={{ color: "#999" }}>
          {formatDate(date)}
        </p>
      )}
      <h4 className="text-xl font-bold mb-1">
        {externalUrl ? (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h4>
      {description && (
        <p className="text-base font-[family-name:var(--font-body)]" style={{ color: "#1a1a1a" }}>
          {description}
        </p>
      )}
    </div>
  );
}
