import { asc, desc, eq, type SQL } from "drizzle-orm";
import { db } from ".";
import { articles } from "./schema";

async function findArticle(condition: SQL) {
  const [article] = await db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      content: articles.content,
      tags: articles.tags,
    })
    .from(articles)
    .where(condition);

  return article;
}

export function getSavedArticleById(id: string) {
  return findArticle(eq(articles.id, id));
}

export function getSavedArticleBySlug(slug: string) {
  return findArticle(eq(articles.slug, slug));
}

export function listArticles() {
  return db
    .select({ id: articles.id, slug: articles.slug, title: articles.title })
    .from(articles)
    .orderBy(asc(articles.sortOrder), desc(articles.createdAt));
}
