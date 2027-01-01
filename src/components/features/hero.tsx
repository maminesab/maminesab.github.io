import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

interface HeroProps {
  headline: string;
  introduction: string;
  location: string;
  /** null: not shown */
  professionalTitle: string | null;
}

export function Hero({ headline, introduction, location, professionalTitle }: HeroProps) {
  return (
    <Container className="pt-16 pb-16 md:pt-28 md:pb-24">
      <h1 className="wide max-w-[20ch] text-display font-semibold text-balance">{headline}</h1>
      <div className="mt-10 grid gap-y-8 md:mt-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="text-muted lg:col-span-3">
          {professionalTitle && <p className="text-ink">{professionalTitle}</p>}
          <p>{location}</p>
        </div>
        <div className="lg:col-span-7">
          <p className="max-w-[38rem] text-xl leading-relaxed">{introduction}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#projects">
              View projects <ArrowDown aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Contact
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  );
}
