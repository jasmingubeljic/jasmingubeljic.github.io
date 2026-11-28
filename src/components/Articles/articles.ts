import type { ComponentType } from "react";
import Article1 from "./Article1";
import Article2 from "./Article2";
import Article3 from "./Article3";

export type ShelfArticle = {
  slug: string;
  title: string;
  Component: ComponentType;
};

export const articles: ShelfArticle[] = [
  {
    slug: "debounce-function-issue-in-useEffect",
    title: "Debounce Function Issue in useEffect",
    Component: Article1,
  },
  {
    slug: "accessing-localhost-from-different-devices",
    title: "Accessing Localhost from Different Devices",
    Component: Article3,
  },
  {
    slug: "push-footer-to-the-bottom",
    title: "Push Footer to the Bottom",
    Component: Article2,
  },
];

export function getArticle(slug: string): ShelfArticle | undefined {
  return articles.find((article) => article.slug === slug);
}
