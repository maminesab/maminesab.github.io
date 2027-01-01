import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** Text link to another page of the site. */
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-2 font-medium text-link">
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
