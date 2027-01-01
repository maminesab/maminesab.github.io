import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { content } from "@/lib/content";
import { readPosts, visiblePosts } from "@/lib/content/documents";
import { buildSiteMetadata } from "@/lib/metadata";
import { visibleNavigation } from "@/lib/routes";
import { mono, sans } from "./fonts";
import "./globals.css";

const { site, profile } = content;
const navigation = visibleNavigation(content.navigation, visiblePosts(readPosts()).length > 0);

export const metadata = buildSiteMetadata(site);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.locale} data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <SkipLink />
        <Header name={site.name} navigation={navigation.main} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer name={site.name} navigation={[...navigation.main, ...navigation.more]} links={profile.links} />
      </body>
    </html>
  );
}
