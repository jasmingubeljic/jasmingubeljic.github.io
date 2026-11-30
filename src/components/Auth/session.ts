import { useSyncExternalStore } from "react";

const SESSION_STORAGE_KEY = "admin-session";
const SESSION_CHANGE_EVENT = "admin-session-change";
const ACTIVE_SESSION_VALUE = "active";

export type SessionStatus = "checking" | "logged-in" | "logged-out";

function notifySessionChange() {
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

function getSessionStatus(): SessionStatus {
  const isActive = localStorage.getItem(SESSION_STORAGE_KEY) === ACTIVE_SESSION_VALUE;
  return isActive ? "logged-in" : "logged-out";
}

function getServerSessionStatus(): SessionStatus {
  return "checking";
}

function subscribeToSession(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    const affectsSession = event.key === SESSION_STORAGE_KEY || event.key === null;
    if (affectsSession) onChange();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(SESSION_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(SESSION_CHANGE_EVENT, onChange);
  };
}

export function startSession() {
  localStorage.setItem(SESSION_STORAGE_KEY, ACTIVE_SESSION_VALUE);
  notifySessionChange();
}

export function endSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  notifySessionChange();
}

export function useSessionStatus() {
  return useSyncExternalStore(
    subscribeToSession,
    getSessionStatus,
    getServerSessionStatus,
  );
}
