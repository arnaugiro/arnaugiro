import { renderMDX } from "@/lib/mdx";

export default async function MDXContent({ source }: { source: string }) {
  return <>{await renderMDX(source)}</>;
}
