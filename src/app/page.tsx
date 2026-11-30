import PageContent from "@/components/PageContent/PageContent";
import { aboutExtensions } from "@/components/Editors/AboutEditor/extensions";
import { getPageContent } from "@/db/pages";

export default async function Home() {
  const content = await getPageContent("about");

  return <PageContent content={content} extensions={aboutExtensions} />;
}
