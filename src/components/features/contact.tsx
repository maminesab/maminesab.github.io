import { ArrowUpRight, Mail } from "lucide-react";
import { BrandIcon } from "@/components/icons/brand-icon";
import type { ProfileLink } from "@/lib/content/schemas";

export function ContactLinks({ links }: { links: ProfileLink[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            className="inline-flex min-h-12 items-center gap-3 rounded-sm border border-control px-5 font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {link.id === "email" ? <Mail aria-hidden="true" className="size-5" /> : <BrandIcon name={link.id} className="size-5" />}
            {link.label}
            {link.id !== "email" && <ArrowUpRight aria-hidden="true" className="size-4" />}
          </a>
        </li>
      ))}
    </ul>
  );
}
