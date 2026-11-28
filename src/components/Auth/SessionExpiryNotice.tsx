"use client";

import { useCallback, useEffect, useState } from "react";
import Toast from "@/components/Toast/Toast";
import {
  endSession,
  getRemainingSessionTime,
  useSessionStatus,
} from "./session";

const EXPIRED_MESSAGE = "Your session expired. You have been logged out.";

export default function SessionExpiryNotice() {
  const status = useSessionStatus();
  const [notification, setNotification] = useState<string | null>(null);
  const dismissNotification = useCallback(() => setNotification(null), []);

  useEffect(() => {
    if (status !== "logged-in") return;

    const timeoutId = window.setTimeout(() => {
      endSession();
      setNotification(EXPIRED_MESSAGE);
    }, getRemainingSessionTime());

    return () => window.clearTimeout(timeoutId);
  }, [status]);

  return <Toast message={notification} onDismiss={dismissNotification} />;
}
