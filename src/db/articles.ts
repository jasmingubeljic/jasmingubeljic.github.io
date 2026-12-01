import { and, asc, desc, eq, isNull, type SQL } from "drizzle-orm";
import { db } from ".";
import { articles } from "./schema";

export const isNotDeleted = isNull(articles.deletedAt);

async function findArticle(condition: SQL) {
  const [article] = await db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      author: articles.author,
      sourceUrl: articles.sourceUrl,
      content: articles.content,
      tags: articles.tags,
      createdAt: articles.createdAt,
    })
    .from(articles)
    .where(and(condition, isNotDeleted));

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
    .where(isNotDeleted)
    .orderBy(asc(articles.sortOrder), desc(articles.createdAt));
}
