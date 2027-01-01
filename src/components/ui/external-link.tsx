import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center gap-1 text-link">
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
    </a>
  );
}
