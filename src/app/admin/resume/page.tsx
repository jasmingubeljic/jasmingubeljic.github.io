import ResumeEditor from "@/components/Editors/ResumeEditor/ResumeEditor";
import { getResumeUrl } from "@/db/siteSettings";
import { requireSession } from "@/auth/session";

export default async function ResumeEditorPage() {
  await requireSession();
  const resumeUrl = await getResumeUrl();

  return (
    <>
      <h1>Edit resume</h1>
      <ResumeEditor initialUrl={resumeUrl ?? ""} />
    </>
  );
}
