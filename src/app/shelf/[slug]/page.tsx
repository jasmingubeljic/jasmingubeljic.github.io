import { notFound } from "next/navigation";
import { articles, getArticle } from "@/components/Articles/articles";

export async function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export default async function Article({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  return <article.Component />;
}
