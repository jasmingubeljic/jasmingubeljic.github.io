import Link from "next/link";
import { articles } from "@/components/Articles/articles";
import styles from "./page.module.css";

export default function Articles() {
  return (
    <>
      <ul className={styles.ul}>
        {articles.map(({ slug, title }) => (
          <li key={slug}>
            <Link href={`/shelf/${slug}`} className={styles.link}>
              {title}
            </Link>
            <Link
              href={`/admin/shelf/${slug}`}
              className={styles["edit-link"]}
              aria-label={`Edit ${title}`}
              title="Edit"
            >
              🖉
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
