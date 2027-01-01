import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ArrowLinkProps {
  href: string;
  /** Longer name for screen readers. It starts with the visible text. */
  label?: string;
  children: ReactNode;
}

/** Text link to another page of the site. */
export function ArrowLink({ href, label, children }: ArrowLinkProps) {
  return (
    <Link href={href} aria-label={label} className="inline-flex min-h-11 items-center gap-2 font-medium text-link">
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
