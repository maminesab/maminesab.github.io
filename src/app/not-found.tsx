import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 md:py-36">
      <h1 className="wide text-title font-semibold">Page not found</h1>
      <p className="mt-4 mb-8 text-lg text-muted">The address may be wrong, or the page has moved.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </Container>
  );
}
