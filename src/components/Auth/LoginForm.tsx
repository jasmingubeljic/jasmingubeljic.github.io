"use client";

import { useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { startSession, useSessionStatus } from "./session";
import styles from "@/components/Editors/Editor.module.css";

const ADMIN_HOME = "/admin/about";

export default function LoginForm() {
  const status = useSessionStatus();
  const router = useRouter();

  useEffect(() => {
    if (status === "logged-in") router.replace(ADMIN_HOME);
  }, [status, router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startSession();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="login-username" className={styles.label}>
          Username
        </label>
        <input
          id="login-username"
          type="text"
          autoComplete="username"
          className={styles.textInput}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="login-password" className={styles.label}>
          Password
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          className={styles.textInput}
        />
      </div>
      <div className={styles.actions}>
        <button type="submit" className="button">
          Log in
        </button>
      </div>
    </form>
  );
}
