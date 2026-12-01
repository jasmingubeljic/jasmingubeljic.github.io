"use server";

import type { JSONContent } from "@tiptap/core";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/auth/session";
import { db } from "@/db";
import { getSavedArticleById, isNotDeleted } from "@/db/articles";
import { articles } from "@/db/schema";
import { isSlugFormatted } from "@/components/Editors/ArticleEditor/slug";
import { isTiptapDocument } from "@/components/Editors/document";
import { isWebUrl } from "@/components/Editors/webUrl";
import type { SaveResult } from "@/components/Editors/SaveBar";

const MAX_TAGS = 10;
const UNIQUE_VIOLATION = "23505";

type ArticleInput = {
  slug: string;
  title: string;
  author: string | null;
  sourceUrl: string | null;
  content: JSONContent;
  tags: string[];
};

type SaveOutcome = { result: SaveResult; createdId?: string };

export type DeleteResult = { status: "idle" | "error" };

function parseJson(serializedValue: string): unknown {
  try {
    return JSON.parse(serializedValue);
  } catch {
    return null;
  }
}

async function isAllowedSlug(id: string | null, slug: string) {
  if (isSlugFormatted(slug)) return true;
  if (!id) return false;

  const savedArticle = await getSavedArticleById(id);
  return savedArticle?.slug === slug;
}

function normalizeTags(rawTags: unknown): string[] | null {
  if (!Array.isArray(rawTags)) return null;
  if (!rawTags.every((tag) => typeof tag === "string")) return null;

  const uniqueTags = new Map<string, string>();
  for (const rawTag of rawTags) {
    const tag = rawTag.trim();
    const lowercaseTag = tag.toLowerCase();
    if (tag !== "" && !uniqueTags.has(lowercaseTag)) uniqueTags.set(lowercaseTag, tag);
  }

  const tags = [...uniqueTags.values()];
  return tags.length <= MAX_TAGS ? tags : null;
}

function readText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function parseArticle(serializedArticle: string): ArticleInput | null {
  const parsed = parseJson(serializedArticle) as Partial<Record<keyof ArticleInput, unknown>>;
  if (typeof parsed !== "object" || parsed === null) return null;

  const slug = readText(parsed.slug);
  const title = readText(parsed.title);
  const author = readText(parsed.author) || null;
  const sourceUrl = readText(parsed.sourceUrl) || null;
  const tags = normalizeTags(parsed.tags);
  const { content } = parsed;

  if (slug === "" || title === "" || tags === null) return null;
  if (sourceUrl !== null && !isWebUrl(sourceUrl)) return null;
  if (!isTiptapDocument(content) || !content.content?.length) return null;

  return { slug, title, author, sourceUrl, content, tags };
}

function isUniqueViolation(error: unknown) {
  const cause = (error as { cause?: { code?: string } })?.cause;
  return cause?.code === UNIQUE_VIOLATION;
}

async function createArticle(article: ArticleInput): Promise<SaveOutcome> {
  const [created] = await db
    .insert(articles)
    .values(article)
    .returning({ id: articles.id });

  return { result: { status: "saved" }, createdId: created.id };
}

async function updateArticle(id: string, article: ArticleInput): Promise<SaveOutcome> {
  const updated = await db
    .update(articles)
    .set(article)
    .where(and(eq(articles.id, id), isNotDeleted))
    .returning({ id: articles.id });

  const status = updated.length > 0 ? "saved" : "invalid";
  return { result: { status } };
}

async function storeArticle(id: string | null, article: ArticleInput): Promise<SaveOutcome> {
  try {
    return id ? await updateArticle(id, article) : await createArticle(article);
  } catch (error) {
    if (isUniqueViolation(error)) return { result: { status: "conflict" } };

    console.error(`Saving the article "${article.slug}" failed`, error);
    return { result: { status: "error" } };
  }
}

function revalidateShelf() {
  revalidatePath("/shelf");
  revalidatePath("/shelf/[slug]", "page");
}

export async function saveArticle(
  id: string | null,
  serializedArticle: string,
): Promise<SaveResult> {
  await requireSession();
  const article = parseArticle(serializedArticle);
  const isValid = article !== null && (await isAllowedSlug(id, article.slug));
  if (!isValid) {
    console.error("Rejected an article: invalid slug, title, content, tags or source");
    return { status: "invalid" };
  }

  const { result, createdId } = await storeArticle(id, article);
  if (result.status === "saved") revalidateShelf();
  if (createdId) redirect(`/admin/shelf/${createdId}`);

  return result;
}

async function markArticleDeleted(id: string) {
  try {
    const deleted = await db
      .update(articles)
      .set({ deletedAt: new Date() })
      .where(and(eq(articles.id, id), isNotDeleted))
      .returning({ id: articles.id });

    return deleted.length > 0;
  } catch (error) {
    console.error(`Deleting the article ${id} failed`, error);
    return false;
  }
}

export async function deleteArticle(id: string): Promise<DeleteResult> {
  await requireSession();
  const wasDeleted = await markArticleDeleted(id);
  if (!wasDeleted) return { status: "error" };

  revalidateShelf();
  redirect("/shelf");
}
