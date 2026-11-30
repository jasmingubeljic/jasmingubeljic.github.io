import type { JSONContent } from "@tiptap/core";

const MAX_SUMMARY_LENGTH = 160;

function collectText(node: JSONContent): string {
  if (node.text) return node.text;

  const childTexts = node.content?.map(collectText) ?? [];
  return childTexts.join("");
}

export function summarizeArticle(content: JSONContent) {
  const firstParagraph = content.content?.find((node) => node.type === "paragraph");
  if (!firstParagraph) return undefined;

  const text = collectText(firstParagraph).trim();
  if (text.length <= MAX_SUMMARY_LENGTH) return text;

  const shortened = text.slice(0, MAX_SUMMARY_LENGTH - 1).trimEnd();
  return `${shortened}…`;
}
