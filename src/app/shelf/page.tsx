import Link from "next/link";
import { articles } from "@/components/Articles/articles";
import EditLink from "@/components/Auth/EditLink";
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
            <EditLink
              href={`/admin/shelf/${slug}`}
              label={`Edit ${title}`}
              className={styles["edit-link"]}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
