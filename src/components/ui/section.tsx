import type { ReactNode } from "react";
import { Container } from "./container";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** Ruled section: the heading stays in the left column, the content sits right of it. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Container>
        <div className="grid gap-y-8 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-x-8">
          <h2 id={`${id}-title`} className="text-xl font-medium lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            {title}
          </h2>
          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </Container>
    </section>
  );
}
