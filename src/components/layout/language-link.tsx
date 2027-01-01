"use client";

import { usePathname } from "next/navigation";
import type { Ui } from "@/lib/content/schemas";
import { otherLanguage } from "@/lib/i18n";

/** Opens the same page in the other language. A normal link, because each language is its own document. */
export function LanguageLink({ texts }: { texts: Ui["switchLanguage"] }) {
  const { locale, path } = otherLanguage(usePathname());
  return (
    <a
      href={path}
      hrefLang={locale}
      lang={locale}
      title={texts.description}
      className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted transition-colors hover:text-accent"
    >
      <span className="sm:hidden" aria-hidden="true">
        {texts.short}
      </span>
      <span className="max-sm:sr-only">{texts.name}</span>
    </a>
  );
}
