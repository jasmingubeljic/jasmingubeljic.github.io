import { notFound } from "next/navigation";
import { articles, getArticle } from "@/components/Articles/articles";
import articleStyles from "@/components/Articles/ArticleContent.module.css";

export async function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export default async function Article({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  return (
    <article className={articleStyles.article}>
      <article.Component />
    </article>
  );
}
