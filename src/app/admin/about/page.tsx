import { connection } from "next/server";
import AboutEditor from "@/components/Editors/AboutEditor/AboutEditor";
import { getPageContent } from "@/db/pages";

export default async function AboutEditorPage() {
  await connection();
  const initialContent = await getPageContent("about");

  return (
    <>
      <h1>Edit about</h1>
      <AboutEditor initialContent={initialContent} />
    </>
  );
}
