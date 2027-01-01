import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import type { Heading } from "@/lib/content/documents";

interface DocumentProps {
  headings: Heading[];
  label: string;
  children: ReactNode;
}

/** Long text with a table of contents in the left column. */
export function Document({ headings, label, children }: DocumentProps) {
  return (
    <Container>
      <div className="grid gap-x-12 gap-y-12 border-t border-line py-14 md:py-20 lg:grid-cols-12">
        <nav aria-labelledby="contents-title" className="lg:sticky lg:top-24 lg:col-span-4 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <p id="contents-title" className="font-semibold">
            {label}
          </p>
          <ul className="mt-3">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="inline-block py-1.5 text-muted transition-colors hover:text-accent">
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </Container>
  );
}
