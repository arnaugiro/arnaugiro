import Link from "next/link";

export default function NotFound() {
  return (
    <div className="in intro">
      <h1>This page doesn&apos;t exist.</h1>
      <p>
        <Link href="/">Go to the homepage</Link>
      </p>
    </div>
  );
}
