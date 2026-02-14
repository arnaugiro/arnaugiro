import { renderMDX } from "@/lib/mdx";

interface MDXContentProps {
  source: string;
}

export default async function MDXContent({ source }: MDXContentProps) {
  const content = await renderMDX(source);

  return <div className="mdx-content">{content}</div>;
}
