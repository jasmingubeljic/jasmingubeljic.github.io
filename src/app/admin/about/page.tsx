import AboutEditor from "@/components/Editors/AboutEditor/AboutEditor";
import { getPageContent } from "@/db/pages";
import { requireSession } from "@/auth/session";

export default async function AboutEditorPage() {
  await requireSession();
  const initialContent = await getPageContent("about");

  return (
    <>
      <h1>Edit about</h1>
      <AboutEditor initialContent={initialContent} />
    </>
  );
}
