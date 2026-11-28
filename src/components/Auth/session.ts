import { useSyncExternalStore } from "react";

const SESSION_STORAGE_KEY = "admin-session-expires-at";
const SESSION_CHANGE_EVENT = "admin-session-change";
const SESSION_DURATION_MS = 60 * 1000;

export type SessionStatus = "checking" | "logged-in" | "logged-out";

function readExpiresAt() {
  const storedValue = localStorage.getItem(SESSION_STORAGE_KEY);
  return storedValue === null ? null : Number(storedValue);
}

function notifySessionChange() {
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

export function getRemainingSessionTime() {
  const expiresAt = readExpiresAt();
  if (expiresAt === null) return 0;

  return Math.max(expiresAt - Date.now(), 0);
}

function getSessionStatus(): SessionStatus {
  return getRemainingSessionTime() > 0 ? "logged-in" : "logged-out";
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
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  localStorage.setItem(SESSION_STORAGE_KEY, String(expiresAt));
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
