"use client";

import Link from "next/link";
import { useSessionStatus } from "./session";

type EditLinkProps = {
  href: string;
  label: string;
  className?: string;
};

export default function EditLink({ href, label, className }: EditLinkProps) {
  const status = useSessionStatus();

  if (status !== "logged-in") return null;

  return (
    <Link href={href} className={className} aria-label={label} title={label}>
      🖉
    </Link>
  );
}
