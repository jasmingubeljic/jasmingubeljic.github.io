import type { JSONContent } from "@tiptap/react";

export const EMPTY_DOCUMENT: JSONContent = { type: "doc", content: [] };

export function isTiptapDocument(value: unknown): value is JSONContent {
  if (typeof value !== "object" || value === null) return false;

  return (value as JSONContent).type === "doc";
}
