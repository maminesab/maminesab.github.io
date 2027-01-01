import type { ReactNode } from "react";
import Link from "next/link";

const variants = {
  primary: "border-signal bg-signal text-canvas hover:border-ink hover:bg-ink",
  secondary: "border-control text-ink hover:border-signal hover:text-signal",
};

interface ButtonLinkProps {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
}

export function ButtonLink({ href, variant = "primary", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center gap-2 rounded-sm border px-5 font-medium transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
