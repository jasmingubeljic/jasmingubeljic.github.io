"use client";

import { useEffect } from "react";

const RESUME_URL = "/resume/Jasmin-G-Resume.pdf";

export default function Resume() {
  useEffect(() => {
    window.location.replace(RESUME_URL);
  }, []);

  return (
    <p>
      Opening my resume…{" "}
      <a href={RESUME_URL}>Click here if it doesn&apos;t open automatically.</a>
    </p>
  );
}
