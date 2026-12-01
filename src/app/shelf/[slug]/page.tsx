import { notFound } from "next/navigation";
import { LuArrowUpRight } from "react-icons/lu";
import ArticleContent from "@/components/ArticleContent/ArticleContent";
import { summarizeArticle } from "@/components/ArticleContent/summary";
import articleStyles from "@/components/Articles/ArticleContent.module.css";
import { getSavedArticleBySlug, listArticles } from "@/db/articles";

const ARTICLE_DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

type ArticleMetaProps = {
  author: string | null;
  sourceUrl: string | null;
  createdAt: Date;
};

function OriginalSource({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={articleStyles.source}
    >
      source
      <LuArrowUpRight aria-hidden="true" />
    </a>
  );
}

function ArticleMeta({ author, sourceUrl, createdAt }: ArticleMetaProps) {
  return (
    <footer className={articleStyles.meta}>
      <span>
        {author && <>Written by {author} · </>}
        <time dateTime={createdAt.toISOString()}>
          {ARTICLE_DATE_FORMAT.format(createdAt)}
        </time>
      </span>
      {sourceUrl && <OriginalSource url={sourceUrl} />}
    </footer>
  );
}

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
      <ArticleMeta
        author={article.author}
        sourceUrl={article.sourceUrl}
        createdAt={article.createdAt}
      />
    </article>
  );
}
