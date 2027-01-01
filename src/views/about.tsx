import { Portrait } from "@/components/features/portrait";
import { TitledList } from "@/components/features/titled-list";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import { type Locale, localePath } from "@/lib/i18n";

export function AboutView({ locale }: { locale: Locale }) {
  const { site, pages, profile, ui } = contentFor(locale);
  return (
    <>
      <Container className="grid gap-x-12 gap-y-10 pt-14 pb-16 md:grid-cols-12 md:pt-20 md:pb-24">
        <div className="md:col-span-7 lg:col-span-8">
          <h1 className="font-serif text-page text-balance">{pages.about.title}</h1>
          <p className="mt-6 max-w-[34ch] font-serif text-title text-balance text-muted">{pages.about.introduction}</p>
          <div className="mt-10 max-w-[42rem] space-y-5 text-lg leading-relaxed">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="max-md:max-w-64 md:col-span-5 lg:col-span-4">
          <div className="md:sticky md:top-28">
            <Portrait portrait={profile.portrait} sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 38vw, 16rem" />
            <p className="mt-4 font-semibold">{site.professionalTitle}</p>
            <p className="mt-4 text-muted">
              <span className="text-ink">{ui.languages}</span>
              <br />
              {profile.languages.join(", ")}
            </p>
          </div>
        </div>
      </Container>
      <Section id="method" title={ui.howIWork}>
        <TitledList items={profile.principles} />
      </Section>
      <Container className="pb-20">
        <div className="flex flex-wrap gap-x-10 gap-y-2">
          <ArrowLink href={localePath(locale, "/experience/")}>{ui.experience}</ArrowLink>
          <ArrowLink href={localePath(locale, "/expertise/")}>{ui.expertise}</ArrowLink>
          <ArrowLink href={localePath(locale, "/contact/")}>{ui.contact}</ArrowLink>
        </div>
      </Container>
    </>
  );
}
