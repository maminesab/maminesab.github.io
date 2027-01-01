import { DefinitionGrid } from "@/components/features/definition-grid";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

const { site, pages, profile, focusAreas } = content;
const page = pages.about;

export const metadata = buildPageMetadata(site, { path: "/about/", ...page });

export default function AboutPage() {
  return (
    <>
      <PageHeader title={page.title} introduction={page.introduction} />
      <Section id="background" title="Background">
        <div className="max-w-[42rem] space-y-5 text-lg leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          <ArrowLink href="/experience/">Experience</ArrowLink>
          <ArrowLink href="/skills/">Skills</ArrowLink>
          <ArrowLink href="/certifications/">Certifications</ArrowLink>
        </div>
      </Section>
      <Section id="focus" title="Focus">
        <DefinitionGrid items={focusAreas} />
      </Section>
      <Section id="languages" title="Languages">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-xl font-semibold">
          {profile.languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </Section>
      <Section id="principles" title="About this site">
        <DefinitionGrid items={profile.principles} />
      </Section>
    </>
  );
}
