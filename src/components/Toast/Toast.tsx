"use client";

import { useEffect } from "react";
import { MdClose } from "react-icons/md";
import styles from "./Toast.module.css";

const AUTO_DISMISS_MS = 5000;

type ToastProps = {
  message: string | null;
  onDismiss: () => void;
};

export default function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return;

    const timeoutId = window.setTimeout(onDismiss, AUTO_DISMISS_MS);
    return () => window.clearTimeout(timeoutId);
  }, [message, onDismiss]);

  return (
    <div aria-live="polite" className={styles.region}>
      {message && (
        <div className={styles.toast}>
          <p className={styles.message}>{message}</p>
          <button
            type="button"
            onClick={onDismiss}
            className={styles.closeButton}
            aria-label="Dismiss notification"
            title="Dismiss"
          >
            <MdClose aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
