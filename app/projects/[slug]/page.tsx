import ItemPage, { itemMetadata, type ItemProps } from "@/components/ItemPage";
import { getPages } from "@/lib/content";

export const generateStaticParams = () =>
  getPages("projects").map(({ slug }) => ({ slug }));

export const generateMetadata = (props: ItemProps) => itemMetadata("projects", props);

export default function Page(props: ItemProps) {
  return <ItemPage section="projects" {...props} />;
}
