"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import type { SaveResult } from "@/components/Editors/SaveBar";

const ALLOWED_PROTOCOLS = ["http:", "https:"];

function isWebUrl(value: string) {
  if (!URL.canParse(value)) return false;

  return ALLOWED_PROTOCOLS.includes(new URL(value).protocol);
}

export async function saveResumeUrl(enteredUrl: string): Promise<SaveResult> {
  const trimmedUrl = enteredUrl.trim();
  const resumeUrl = trimmedUrl === "" ? null : trimmedUrl;

  if (resumeUrl !== null && !isWebUrl(resumeUrl)) return { status: "invalid" };

  try {
    await db
      .insert(siteSettings)
      .values({ resumeUrl })
      .onConflictDoUpdate({ target: siteSettings.id, set: { resumeUrl } });
  } catch (error) {
    console.error("Saving the resume URL failed", error);
    return { status: "error" };
  }

  revalidatePath("/", "layout");
  return { status: "saved" };
}
