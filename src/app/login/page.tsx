import LoginForm from "@/components/Auth/LoginForm";
import styles from "./page.module.css";

export const metadata = {
  title: "Log in · Jasmin Gubeljić",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <h1>Log in</h1>
      <LoginForm />
    </div>
  );
}
