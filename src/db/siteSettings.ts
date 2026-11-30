import { db } from ".";
import { siteSettings } from "./schema";

export async function getResumeUrl() {
  const [settings] = await db
    .select({ resumeUrl: siteSettings.resumeUrl })
    .from(siteSettings);

  return settings?.resumeUrl ?? null;
}
