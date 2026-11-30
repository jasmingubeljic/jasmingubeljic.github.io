"use client";

import type { ReactNode } from "react";
import { useSessionStatus } from "./session";

export default function AdminOnly({ children }: { children: ReactNode }) {
  const status = useSessionStatus();

  if (status !== "logged-in") return null;

  return children;
}
