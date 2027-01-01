import type { ReactNode } from "react";
import { Container } from "./container";

interface PageHeaderProps {
  title: string;
  introduction?: string;
  children?: ReactNode;
}

/** Title area of every page except the home page. */
export function PageHeader({ title, introduction, children }: PageHeaderProps) {
  return (
    <Container className="pt-14 pb-12 md:pt-24 md:pb-16">
      <h1 className="wide max-w-[24ch] text-page font-semibold text-balance">{title}</h1>
      {introduction && <p className="mt-6 max-w-[42rem] text-xl leading-relaxed">{introduction}</p>}
      {children && <div className="mt-8">{children}</div>}
    </Container>
  );
}
