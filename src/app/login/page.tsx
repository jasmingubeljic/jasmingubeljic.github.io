import { redirect } from "next/navigation";
import LoginForm from "@/components/Auth/LoginForm";
import { ADMIN_HOME, getCurrentUser } from "@/auth/session";
import styles from "./page.module.css";

export const metadata = {
  title: "Log in · Jasmin Gubeljić",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect(ADMIN_HOME);

  return (
    <div className={styles.page}>
      <h1>Log in</h1>
      <LoginForm />
    </div>
  );
}
