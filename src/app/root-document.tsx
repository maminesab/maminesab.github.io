import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/analytics";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeScript } from "@/components/layout/theme-script";
import { contentFor } from "@/lib/content";
import { type Locale, localePath } from "@/lib/i18n";
import { fontVariables } from "./fonts";
import "./globals.css";

/** The whole document around a page. Each language has its own root layout, so <html lang> is correct without JavaScript. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { site, profile, navigation, ui } = contentFor(locale);
  const links = navigation.map((item) => ({ ...item, href: localePath(locale, item.href) }));
  const home = localePath(locale, "/");
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={fontVariables} suppressHydrationWarning>
      <body className="bg-canvas font-sans text-ink antialiased">
        <ThemeScript />
        <SkipLink label={ui.skipToContent} />
        <Header name={site.name} home={home} navigation={links} ui={ui} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer name={site.name} title={site.professionalTitle} navigation={links} links={profile.links} feedback={localePath(locale, "/feedback/")} ui={ui} />
        <Analytics />
      </body>
    </html>
  );
}
