import type { ReactNode } from "react";
import { Container } from "./container";

interface PageHeaderProps {
  title: string;
  introduction: string;
  children?: ReactNode;
}

/** Title area of most pages. */
export function PageHeader({ title, introduction, children }: PageHeaderProps) {
  return (
    <Container className="pt-14 pb-14 md:pt-20 md:pb-20">
      <h1 className="max-w-[22ch] font-serif text-page text-balance">{title}</h1>
      <p className="mt-6 max-w-[42rem] text-lead text-muted">{introduction}</p>
      {children && <div className="mt-10">{children}</div>}
    </Container>
  );
}
