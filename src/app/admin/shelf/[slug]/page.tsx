import { notFound } from "next/navigation";
import ArticleEditor from "@/components/Editors/ArticleEditor/ArticleEditor";
import { articles, getArticle } from "@/components/Articles/articles";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export default async function ArticleEditorPage({ params }) {
  const { slug } = await params;

  if (!getArticle(slug)) notFound();

  return (
    <>
      <h1>Edit article</h1>
      <ArticleEditor />
    </>
  );
}
