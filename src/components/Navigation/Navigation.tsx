import Link from "next/link";
import EditLink from "@/components/Auth/EditLink";
import styles from "./Navigation.module.css";

export default function Navigation() {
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
          <Link
            className={styles.link}
            href="https://oidxciuvrzcccopjpeqq.supabase.co/storage/v1/object/public/portfolio/Jasmin-G-Resume.pdf"
            rel="noopener noreferrer"
            target="_blank"
          >
            resume
          </Link>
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
