"use client";

import { useActionState, useEffect } from "react";
import { login, type LoginResult } from "@/auth/actions";
import { endSession } from "./session";
import styles from "@/components/Editors/Editor.module.css";

const INITIAL_LOGIN_RESULT: LoginResult = { status: "idle" };

const ERROR_MESSAGES: Record<LoginResult["status"], string> = {
  idle: "",
  invalid: "Wrong username or password.",
  error: "Couldn't log in. Please try again.",
};

export default function LoginForm() {
  const [result, submit, isLoggingIn] = useActionState(login, INITIAL_LOGIN_RESULT);

  useEffect(() => {
    endSession();
  }, []);

  return (
    <form action={submit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="login-username" className={styles.label}>
          Username
        </label>
        <input
          id="login-username"
          name="username"
          type="text"
          autoComplete="username"
          defaultValue={result.username}
          required
          className={styles.textInput}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="login-password" className={styles.label}>
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={styles.textInput}
        />
      </div>
      <div className={styles.actions}>
        <p role="status" className={styles.error}>
          {ERROR_MESSAGES[result.status]}
        </p>
        <button type="submit" disabled={isLoggingIn} className="button">
          {isLoggingIn ? "Logging in..." : "Log in"}
        </button>
      </div>
    </form>
  );
}
