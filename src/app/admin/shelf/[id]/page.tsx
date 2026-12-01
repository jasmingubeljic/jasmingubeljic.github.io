import { notFound, redirect } from "next/navigation";
import styles from "@/app/admin/layout.module.css";
import ArticleEditor from "@/components/Editors/ArticleEditor/ArticleEditor";
import DeleteArticleButton from "@/components/Editors/ArticleEditor/DeleteArticleButton";
import { getSavedArticleById, getSavedArticleBySlug } from "@/db/articles";
import { requireSession } from "@/auth/session";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function redirectSlugToId(slug: string): Promise<never> {
  const savedArticle = await getSavedArticleBySlug(slug);
  if (!savedArticle) notFound();

  redirect(`/admin/shelf/${savedArticle.id}`);
}

export default async function ArticleEditorPage({ params }) {
  await requireSession();
  const { id } = await params;

  if (!UUID_PATTERN.test(id)) await redirectSlugToId(id);

  const savedArticle = await getSavedArticleById(id);
  if (!savedArticle) notFound();

  const { id: articleId, ...article } = savedArticle;

  return (
    <>
      <div className={styles.heading}>
        <h1>Edit article</h1>
        <DeleteArticleButton
          articleId={articleId}
          title={article.title}
          className={styles["delete-button"]}
        />
      </div>
      <ArticleEditor key={articleId} articleId={articleId} initialArticle={article} />
    </>
  );
}
