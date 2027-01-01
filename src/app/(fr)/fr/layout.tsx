import type { ReactNode } from "react";
import { RootDocument } from "@/app/root-document";
import { contentFor } from "@/lib/content";
import { buildSiteMetadata } from "@/lib/metadata";

export const metadata = buildSiteMetadata(contentFor("fr").site);

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
