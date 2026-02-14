import Link from "next/link";
import Image from "next/image";

interface PortfolioCardProps {
  title: string;
  thumbnail: string;
  href: string;
}

export default function PortfolioCard({
  title,
  thumbnail,
  href,
}: PortfolioCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="aspect-square relative overflow-hidden bg-white">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-contain transition-opacity duration-300 group-hover:opacity-0"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h4 className="text-base font-bold text-center px-2 text-foreground">
            {title}
          </h4>
        </div>
      </div>
    </Link>
  );
}
