import { notFound } from "next/navigation";
import ArticleContent from "@/components/ArticleContent/ArticleContent";
import { summarizeArticle } from "@/components/ArticleContent/summary";
import articleStyles from "@/components/Articles/ArticleContent.module.css";
import { getSavedArticleBySlug, listArticles } from "@/db/articles";

export async function generateStaticParams() {
  const articles = await listArticles();
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getSavedArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.title} · Jasmin Gubeljić`,
    description: summarizeArticle(article.content),
  };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const article = await getSavedArticleBySlug(slug);

  if (!article) notFound();

  return (
    <article className={articleStyles.article}>
      <h1>{article.title}</h1>
      <ArticleContent content={article.content} />
    </article>
  );
}
