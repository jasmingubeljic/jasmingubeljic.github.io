import ArticleEditor from "@/components/Editors/ArticleEditor/ArticleEditor";
import { EMPTY_DOCUMENT } from "@/components/Editors/document";
import { requireSession } from "@/auth/session";

const NEW_ARTICLE = {
  slug: "",
  title: "",
  author: null,
  sourceUrl: null,
  content: EMPTY_DOCUMENT,
  tags: [],
};

export default async function NewArticlePage() {
  await requireSession();

  return (
    <>
      <h1>New article</h1>
      <ArticleEditor articleId={null} initialArticle={NEW_ARTICLE} />
    </>
  );
}
