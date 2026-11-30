import { eq } from "drizzle-orm";
import { connection } from "next/server";
import AboutEditor from "@/components/Editors/AboutEditor/AboutEditor";
import { EMPTY_DOCUMENT, isTiptapDocument } from "@/components/Editors/document";
import { db } from "@/db";
import { pages } from "@/db/schema";

async function loadAboutContent() {
  await connection();

  const [aboutPage] = await db
    .select({ content: pages.content })
    .from(pages)
    .where(eq(pages.key, "about"));

  const savedContent = aboutPage?.content;
  return isTiptapDocument(savedContent) ? savedContent : EMPTY_DOCUMENT;
}

export default async function AboutEditorPage() {
  const initialContent = await loadAboutContent();

  return (
    <>
      <h1>Edit about</h1>
      <AboutEditor initialContent={initialContent} />
    </>
  );
}
