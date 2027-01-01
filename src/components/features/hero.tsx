import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { Profile } from "@/lib/content/schemas";
import { Portrait } from "./portrait";

interface HeroProps {
  profile: Pick<Profile, "headline" | "introduction" | "portrait">;
  professionalTitle: string;
  projects: { label: string; href: string };
  contact: { label: string; href: string };
}

export function Hero({ profile, professionalTitle, projects, contact }: HeroProps) {
  return (
    <Container className="grid gap-x-12 gap-y-12 pt-12 pb-20 md:grid-cols-12 md:items-center md:pt-16 md:pb-28">
      <div className="md:col-span-7 lg:col-span-7">
        <p className="text-lg">{professionalTitle}</p>
        <h1 className="mt-6 max-w-[17ch] font-serif text-display text-balance">{profile.headline}</h1>
        <p className="mt-8 max-w-[38rem] text-lead text-muted">{profile.introduction}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={projects.href}>{projects.label}</ButtonLink>
          <ButtonLink href={contact.href} variant="secondary">
            {contact.label}
          </ButtonLink>
        </div>
      </div>
      <div className="max-md:max-w-72 md:col-span-5 lg:col-span-5 lg:pl-8">
        <Portrait portrait={profile.portrait} sizes="(min-width: 64rem) 28rem, (min-width: 48rem) 38vw, 18rem" priority />
      </div>
    </Container>
  );
}
