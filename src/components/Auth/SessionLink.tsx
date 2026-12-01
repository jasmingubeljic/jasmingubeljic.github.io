"use client";

import Link from "next/link";
import { LuKeyRound, LuLogOut } from "react-icons/lu";
import { useSessionStatus } from "./session";

export default function SessionLink({ className }: { className?: string }) {
  const status = useSessionStatus();

  if (status === "checking") return null;

  if (status === "logged-in") {
    return (
      <a href="/logout" className={className} aria-label="Log out" title="Log out">
        <LuLogOut />
      </a>
    );
  }

  return (
    <Link href="/login" className={className} aria-label="Log in" title="Log in">
      <LuKeyRound />
    </Link>
  );
}
