"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useSessionStatus } from "./session";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const status = useSessionStatus();
  const router = useRouter();

  useEffect(() => {
    if (status === "logged-out") router.replace("/login");
  }, [status, router]);

  if (status !== "logged-in") return null;

  return children;
}
