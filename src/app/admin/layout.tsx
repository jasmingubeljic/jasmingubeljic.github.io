import styles from "./layout.module.css";

export const metadata = {
  title: "Admin · Jasmin Gubeljić",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className={styles.admin}>{children}</div>;
}
