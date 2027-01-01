"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  className: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Link that marks the current page, and the section of a page below it. */
export function NavLink({ href, className, onClick, children }: NavLinkProps) {
  const pathname = usePathname();
  const current = pathname === href ? "page" : pathname.startsWith(href) ? "true" : undefined;
  return (
    <Link href={href} onClick={onClick} aria-current={current} className={`border-b-2 border-transparent aria-[current]:border-accent aria-[current]:text-ink ${className}`}>
      {children}
    </Link>
  );
}
