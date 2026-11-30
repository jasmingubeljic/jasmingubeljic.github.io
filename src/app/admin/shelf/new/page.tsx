import ArticleEditor from "@/components/Editors/ArticleEditor/ArticleEditor";
import { EMPTY_DOCUMENT } from "@/components/Editors/document";

const NEW_ARTICLE = { slug: "", title: "", content: EMPTY_DOCUMENT, tags: [] };

export default function NewArticlePage() {
  return (
    <>
      <h1>New article</h1>
      <ArticleEditor articleId={null} initialArticle={NEW_ARTICLE} />
    </>
  );
}
