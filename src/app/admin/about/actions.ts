"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { pages } from "@/db/schema";
import { isTiptapDocument } from "@/components/Editors/document";

export type SaveResult = { status: "idle" | "saved" | "error" };

function parseJson(serializedContent: string): unknown {
  try {
    return JSON.parse(serializedContent);
  } catch {
    return null;
  }
}

export async function saveAboutContent(serializedContent: string): Promise<SaveResult> {
  const content = parseJson(serializedContent);
  if (!isTiptapDocument(content)) {
    console.error("Rejected the about page content: it is not a Tiptap document");
    return { status: "error" };
  }

  try {
    await db
      .insert(pages)
      .values({ key: "about", content })
      .onConflictDoUpdate({ target: pages.key, set: { content } });
  } catch (error) {
    console.error("Saving the about page failed", error);
    return { status: "error" };
  }

  revalidatePath("/");
  return { status: "saved" };
}
