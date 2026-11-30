import AboutContent from "@/components/AboutContent/AboutContent";
import { getPageContent } from "@/db/pages";

export default async function Home() {
  const content = await getPageContent("about");

  return <AboutContent content={content} />;
}
