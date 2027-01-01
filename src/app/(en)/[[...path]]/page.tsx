import { pageFor, type PageProps, staticPaths } from "@/views";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticPaths();
}

export async function generateMetadata({ params }: PageProps) {
  return pageFor("en", (await params).path).metadata;
}

export default async function EnglishPage({ params }: PageProps) {
  return pageFor("en", (await params).path).view;
}
