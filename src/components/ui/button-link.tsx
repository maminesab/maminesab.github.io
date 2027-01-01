import type { ReactNode } from "react";
import Link from "next/link";

const variants = {
  primary: "border-ink bg-ink text-canvas hover:border-accent hover:bg-accent",
  secondary: "border-control text-ink hover:border-accent hover:text-accent",
};

export const buttonClass = (variant: keyof typeof variants) =>
  `inline-flex min-h-12 items-center gap-2 rounded-sm border px-5 font-medium transition-colors ${variants[variant]}`;

interface ButtonLinkProps {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
}

export function ButtonLink({ href, variant = "primary", children }: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}
