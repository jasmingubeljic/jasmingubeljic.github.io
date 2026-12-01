"use client";

import { useEffect } from "react";
import { startSession } from "./session";

export default function SignedInMarker() {
  useEffect(() => {
    startSession();
  }, []);

  return null;
}
