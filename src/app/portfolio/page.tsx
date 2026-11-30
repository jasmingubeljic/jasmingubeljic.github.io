import PageContent from "@/components/PageContent/PageContent";
import { portfolioExtensions } from "@/components/Editors/PortfolioEditor/extensions";
import { getPageContent } from "@/db/pages";

export default async function Portfolio() {
  const content = await getPageContent("portfolio");

  return <PageContent content={content} extensions={portfolioExtensions} />;
}
