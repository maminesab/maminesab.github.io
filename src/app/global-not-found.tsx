import type { Metadata } from "next";
import { ThemeScript } from "@/components/layout/theme-script";
import { contentFor } from "@/lib/content";
import { siteTitle } from "@/lib/metadata";
import { fontVariables } from "./fonts";
import "./globals.css";

const { site } = contentFor("en");

export const metadata: Metadata = {
  title: `Page not found | ${siteTitle(site)}`,
  robots: { index: false, follow: false },
};

// GitHub Pages has one 404 page for the whole site, so it speaks both languages.
const messages = [
  { lang: "en", title: "Page not found", text: "The address may be wrong, or the page has moved.", link: "Go to the home page", href: "/" },
  { lang: "fr", title: "Page introuvable", text: "L’adresse est peut-être erronée, ou la page a été déplacée.", link: "Aller à la page d’accueil", href: "/fr/" },
];

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="bg-canvas font-sans text-ink antialiased">
        <ThemeScript />
        <main className="mx-auto grid min-h-screen w-full max-w-7xl content-center gap-16 px-5 py-20 sm:px-8 md:grid-cols-2 lg:px-12">
          {messages.map(({ lang, title, text, link, href }, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <section key={lang} lang={lang}>
                <Heading className="font-serif text-page">{title}</Heading>
                <p className="mt-4 mb-8 text-lg text-muted">{text}</p>
                <a href={href} className="inline-flex min-h-12 items-center rounded-sm border border-control px-5 font-medium transition-colors hover:border-accent hover:text-accent">
                  {link}
                </a>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
