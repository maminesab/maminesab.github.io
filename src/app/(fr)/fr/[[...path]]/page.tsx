import { pageFor, type PageProps, staticPaths } from "@/views";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticPaths();
}

export async function generateMetadata({ params }: PageProps) {
  return pageFor("fr", (await params).path).metadata;
}

export default async function FrenchPage({ params }: PageProps) {
  return pageFor("fr", (await params).path).view;
}
