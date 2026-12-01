import { notFound } from "next/navigation";
import ArticleContent from "@/components/ArticleContent/ArticleContent";
import { summarizeArticle } from "@/components/ArticleContent/summary";
import articleStyles from "@/components/Articles/ArticleContent.module.css";
import { getSavedArticleBySlug, listArticles } from "@/db/articles";

const ARTICLE_DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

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
    authors: article.author ? [{ name: article.author }] : undefined,
  };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const article = await getSavedArticleBySlug(slug);

  if (!article) notFound();

  return (
    <article className={articleStyles.article}>
      <h1>{article.title}</h1>
      {article.tags.length > 0 && (
        <ul className={articleStyles.tags} aria-label="Tags">
          {article.tags.map((tag) => (
            <li key={tag} className={articleStyles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      )}
      <ArticleContent content={article.content} />
      <footer className={articleStyles.meta}>
        {article.author && <>Written by {article.author} · </>}
        <time dateTime={article.createdAt.toISOString()}>
          {ARTICLE_DATE_FORMAT.format(article.createdAt)}
        </time>
      </footer>
    </article>
  );
}
