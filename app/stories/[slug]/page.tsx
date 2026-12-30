import ItemPage, { itemMetadata, type ItemProps } from "@/components/ItemPage";
import { getPages } from "@/lib/content";

export const generateStaticParams = () =>
  getPages("stories").map(({ slug }) => ({ slug }));

export const generateMetadata = (props: ItemProps) => itemMetadata("stories", props);

export default function Page(props: ItemProps) {
  return <ItemPage section="stories" {...props} />;
}
