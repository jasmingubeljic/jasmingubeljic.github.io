"use client";

import { useEffect } from "react";
import Link from "next/link";
import { endSession } from "./session";

export default function LogoutNotice() {
  useEffect(() => {
    endSession();
  }, []);

  return (
    <p>
      You have been logged out. <Link href="/login">Log in again</Link>
    </p>
  );
}
