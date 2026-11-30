import { eq } from "drizzle-orm";
import { EMPTY_DOCUMENT, isTiptapDocument } from "@/components/Editors/document";
import { db } from ".";
import { pages } from "./schema";

export type PageKey = (typeof pages.key.enumValues)[number];

export async function getPageContent(key: PageKey) {
  const [page] = await db
    .select({ content: pages.content })
    .from(pages)
    .where(eq(pages.key, key));

  const savedContent = page?.content;
  return isTiptapDocument(savedContent) ? savedContent : EMPTY_DOCUMENT;
}
