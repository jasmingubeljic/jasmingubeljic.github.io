import { connection } from "next/server";
import PortfolioEditor from "@/components/Editors/PortfolioEditor/PortfolioEditor";
import { getPageContent } from "@/db/pages";

export default async function PortfolioEditorPage() {
  await connection();
  const initialContent = await getPageContent("portfolio");

  return (
    <>
      <h1>Edit portfolio</h1>
      <PortfolioEditor initialContent={initialContent} />
    </>
  );
}
