import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import type { Heading } from "@/lib/content/documents";

/** Long text with a table of contents in the left column. */
export function Document({ headings, children }: { headings: Heading[]; children: ReactNode }) {
  return (
    <Container>
      <div className="grid gap-y-10 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-x-8">
        <nav aria-labelledby="contents-title" className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
          <p id="contents-title" className="text-xl font-medium">
            On this page
          </p>
          <ul className="mt-4">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="inline-block py-1.5 text-muted transition-colors hover:text-signal">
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
