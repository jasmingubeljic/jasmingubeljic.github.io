import { connection } from "next/server";
import ResumeEditor from "@/components/Editors/ResumeEditor/ResumeEditor";
import { getResumeUrl } from "@/db/siteSettings";

export default async function ResumeEditorPage() {
  await connection();
  const resumeUrl = await getResumeUrl();

  return (
    <>
      <h1>Edit resume</h1>
      <ResumeEditor initialUrl={resumeUrl ?? ""} />
    </>
  );
}
