import { EducationEntry } from "@/components/features/education-entry";
import { RoleEntry } from "@/components/features/role-entry";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

const { site, pages, experience, education } = content;
const page = pages.experience;

export const metadata = buildPageMetadata(site, { path: "/experience/", ...page });

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title={page.title} introduction={page.introduction} />
      <Section id="roles" title="Roles">
        <div className="space-y-14">
          {experience.map((role) => (
            <RoleEntry key={role.id} role={role} professionalTitle={site.professionalTitle} locale={site.locale} />
          ))}
        </div>
      </Section>
      <Section id="education" title="Education">
        <div className="space-y-10">
          {education.map((item) => (
            <EducationEntry key={item.id} education={item} />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
          <ArrowLink href="/skills/">Skills</ArrowLink>
          <ArrowLink href="/certifications/">Certifications</ArrowLink>
        </div>
      </Section>
    </>
  );
}
