import type { ReactNode } from "react";
import { ArrowLink } from "./arrow-link";
import { Container } from "./container";

interface SectionProps {
  id: string;
  title: string;
  /** Link to the page with more about it */
  action?: { label: string; href: string };
  /** Small heading above entries that have large titles of their own */
  quiet?: boolean;
  children: ReactNode;
}

export function Section({ id, title, action, quiet = false, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Container className="pb-20 md:pb-28">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 md:mb-10">
          <h2 id={`${id}-title`} className={quiet ? "text-lg text-muted" : "font-serif text-section"}>
            {title}
          </h2>
          {action && <ArrowLink href={action.href}>{action.label}</ArrowLink>}
        </div>
        {children}
      </Container>
    </section>
  );
}
