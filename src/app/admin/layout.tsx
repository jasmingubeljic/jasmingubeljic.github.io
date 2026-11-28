import AdminGuard from "@/components/Auth/AdminGuard";
import styles from "./layout.module.css";

export const metadata = {
  title: "Admin · Jasmin Gubeljić",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <AdminGuard>
      <div className={styles.admin}>{children}</div>
    </AdminGuard>
  );
}
