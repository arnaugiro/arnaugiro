import ItemPage, { itemMetadata, type ItemProps } from "@/components/ItemPage";
import { getPages } from "@/lib/content";

export const generateStaticParams = () =>
  getPages("work").map(({ slug }) => ({ slug }));

export const generateMetadata = (props: ItemProps) => itemMetadata("work", props);

export default function Page(props: ItemProps) {
  return <ItemPage section="work" {...props} />;
}
