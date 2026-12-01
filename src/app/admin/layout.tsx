import { requireSession } from "@/auth/session";
import SignedInMarker from "@/components/Auth/SignedInMarker";
import styles from "./layout.module.css";

export const metadata = {
  title: "Admin · Jasmin Gubeljić",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }) {
  await requireSession();

  return (
    <div className={styles.admin}>
      <SignedInMarker />
      {children}
    </div>
  );
}
