import type { ReactNode } from "react";
import { RootDocument } from "@/app/root-document";
import { contentFor } from "@/lib/content";
import { buildSiteMetadata } from "@/lib/metadata";

export const metadata = buildSiteMetadata(contentFor("en").site);

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
