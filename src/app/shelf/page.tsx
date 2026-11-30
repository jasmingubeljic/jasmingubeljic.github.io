import Link from "next/link";
import AdminOnly from "@/components/Auth/AdminOnly";
import EditLink from "@/components/Auth/EditLink";
import { listArticles } from "@/db/articles";
import styles from "./page.module.css";

export default async function Articles() {
  const articles = await listArticles();

  return (
    <>
      <ul className={styles.ul}>
        <AdminOnly>
          <li>
            <Link href="/admin/shelf/new" className={styles.link}>
              + Add article
            </Link>
          </li>
        </AdminOnly>
        {articles.map(({ id, slug, title }) => (
          <li key={id}>
            <Link href={`/shelf/${slug}`} className={styles.link}>
              {title}
            </Link>
            <EditLink
              href={`/admin/shelf/${id}`}
              label={`Edit ${title}`}
              className={styles["edit-link"]}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
