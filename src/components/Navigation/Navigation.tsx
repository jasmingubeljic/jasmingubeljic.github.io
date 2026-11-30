import Link from "next/link";
import EditLink from "@/components/Auth/EditLink";
import { getResumeUrl } from "@/db/siteSettings";
import styles from "./Navigation.module.css";

function ResumeLink({ url }: { url: string | null }) {
  if (!url) return <span className={styles.link}>resume</span>;

  return (
    <a
      className={styles.link}
      href={url}
      rel="noopener noreferrer"
      target="_blank"
    >
      resume
    </a>
  );
}

export default async function Navigation() {
  const resumeUrl = await getResumeUrl();

  return (
    <nav>
      <ul className={styles.ul}>
        <li className={styles.list}>
          <Link className={styles.link} href="/">
            about
          </Link>
          <EditLink
            href="/admin/about"
            label="Edit about"
            className={styles["edit-link"]}
          />
        </li>
        <li className={styles.list}>
          <ResumeLink url={resumeUrl} />
          <EditLink
            href="/admin/resume"
            label="Edit resume"
            className={styles["edit-link"]}
          />
        </li>
        <li className={styles.list}>
          <Link className={styles.link} href="/shelf">
            shelf
          </Link>
          <EditLink
            href="/shelf"
            label="Edit shelf"
            className={styles["edit-link"]}
          />
        </li>
        <li className={styles.list}>
          <Link className={styles.link} href="/portfolio">
            portfolio{" "}
          </Link>
          <EditLink
            href="/admin/portfolio"
            label="Edit portfolio"
            className={styles["edit-link"]}
          />
        </li>
      </ul>
    </nav>
  );
}
