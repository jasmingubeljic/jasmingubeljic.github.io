import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import ArticleEditor from "@/components/Editors/ArticleEditor/ArticleEditor";
import { getArticle } from "@/components/Articles/articles";
import { EMPTY_DOCUMENT } from "@/components/Editors/document";
import { getSavedArticleById, getSavedArticleBySlug } from "@/db/articles";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function loadArticleById(id: string) {
  const savedArticle = await getSavedArticleById(id);
  if (!savedArticle) notFound();

  const { id: articleId, ...article } = savedArticle;
  return { articleId, article };
}

async function loadRegisteredArticle(slug: string) {
  const registeredArticle = getArticle(slug);
  if (!registeredArticle) notFound();

  const savedArticle = await getSavedArticleBySlug(slug);
  if (savedArticle) redirect(`/admin/shelf/${savedArticle.id}`);

  const article = {
    slug: registeredArticle.slug,
    title: registeredArticle.title,
    content: EMPTY_DOCUMENT,
    tags: [],
  };
  return { articleId: null, article };
}

export default async function ArticleEditorPage({ params }) {
  await connection();
  const { id } = await params;
  const isArticleId = UUID_PATTERN.test(id);
  const { articleId, article } = isArticleId
    ? await loadArticleById(id)
    : await loadRegisteredArticle(id);

  return (
    <>
      <h1>Edit article</h1>
      <ArticleEditor key={articleId ?? id} articleId={articleId} initialArticle={article} />
    </>
  );
}
