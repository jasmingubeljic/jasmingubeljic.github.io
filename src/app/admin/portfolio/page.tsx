import PortfolioEditor from "@/components/Editors/PortfolioEditor/PortfolioEditor";
import { getPageContent } from "@/db/pages";
import { requireSession } from "@/auth/session";

export default async function PortfolioEditorPage() {
  await requireSession();
  const initialContent = await getPageContent("portfolio");

  return (
    <>
      <h1>Edit portfolio</h1>
      <PortfolioEditor initialContent={initialContent} />
    </>
  );
}
