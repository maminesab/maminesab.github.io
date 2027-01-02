import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { type ComponentProps, isValidElement, type ReactNode } from "react";
import { Screenshot } from "@/components/features/screenshot";
import { Architecture } from "@/components/mdx/architecture";
import { Flow } from "@/components/mdx/flow";
import type { Screenshot as ScreenshotData, Ui } from "@/lib/content/schemas";
import { slugify } from "@/lib/format";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : "";
}

/** Elements of the long texts. The labels depend on the language. */
export const mdxComponents = (ui: Pick<Ui, "codeExample" | "table">): MDXComponents => ({
  h2: ({ children }) => (
    <h2 id={slugify(textOf(children))} className="mt-16 mb-5 font-serif text-title text-balance first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-10 mb-3 text-xl font-semibold">{children}</h3>,
  p: ({ children }) => <p className="my-5 max-w-[42rem] text-lg leading-relaxed first:mt-0">{children}</p>,
  ul: ({ children }) => (
    <ul className="my-5 max-w-[42rem] list-disc space-y-2 pl-5 text-lg leading-relaxed marker:text-control">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 max-w-[42rem] list-decimal space-y-2 pl-6 text-lg leading-relaxed marker:text-muted">{children}</ol>
  ),
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className="text-link">
        {children}
      </Link>
    ) : (
      <a href={href} className="text-link">
        {children}
      </a>
    ),
  code: ({ children }) => (
    <code className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[0.875em] break-words in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-sm">
      {children}
    </code>
  ),
  // Focusable, so that wide content can be scrolled with the keyboard.
  pre: ({ children }) => (
    <pre tabIndex={0} role="group" aria-label={ui.codeExample} className="my-8 overflow-x-auto rounded-sm border border-line bg-surface p-5 leading-relaxed">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div tabIndex={0} role="group" aria-label={ui.table} className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-left leading-relaxed">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-control py-3 pr-6 align-bottom font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-b border-line py-3 pr-6 align-top first:w-2/5">{children}</td>,
  Flow: (props: ComponentProps<typeof Flow>) => (
    <div className="my-10">
      <Flow {...props} />
    </div>
  ),
  Architecture: (props: ComponentProps<typeof Architecture>) => (
    <div className="my-10">
      <Architecture {...props} />
    </div>
  ),
  Screenshot: (props: ScreenshotData) => (
    <div className="my-10">
      <Screenshot screenshot={props} />
    </div>
  ),
});

/** Required by @next/mdx. The case study view passes the real components. */
export function useMDXComponents(): MDXComponents {
  return {};
}
