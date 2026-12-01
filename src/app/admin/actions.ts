"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/auth/session";
import { db } from "@/db";
import { pages } from "@/db/schema";
import type { PageKey } from "@/db/pages";
import { isTiptapDocument } from "@/components/Editors/document";
import type { SaveResult } from "@/components/Editors/SaveBar";

const PUBLIC_PATHS: Record<PageKey, string> = {
  about: "/",
  portfolio: "/portfolio",
};

function isPageKey(value: unknown): value is PageKey {
  return typeof value === "string" && Object.hasOwn(PUBLIC_PATHS, value);
}

function parseJson(serializedContent: string): unknown {
  try {
    return JSON.parse(serializedContent);
  } catch {
    return null;
  }
}

export async function savePageContent(
  key: PageKey,
  serializedContent: string,
): Promise<SaveResult> {
  await requireSession();
  if (!isPageKey(key)) return { status: "invalid" };

  const content = parseJson(serializedContent);
  if (!isTiptapDocument(content)) {
    console.error(`Rejected the ${key} page content: it is not a Tiptap document`);
    return { status: "invalid" };
  }

  try {
    await db
      .insert(pages)
      .values({ key, content })
      .onConflictDoUpdate({ target: pages.key, set: { content } });
  } catch (error) {
    console.error(`Saving the ${key} page failed`, error);
    return { status: "error" };
  }

  revalidatePath(PUBLIC_PATHS[key]);
  return { status: "saved" };
}
