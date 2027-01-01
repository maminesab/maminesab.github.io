import { EducationEntry } from "@/components/features/education-entry";
import { RoleEntry } from "@/components/features/role-entry";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { contentFor } from "@/lib/content";
import { type Locale, localePath } from "@/lib/i18n";

export function ExperienceView({ locale }: { locale: Locale }) {
  const { pages, experience, education, ui } = contentFor(locale);
  return (
    <>
      <PageHeader title={pages.experience.title} introduction={pages.experience.introduction} />
      <Container className="pb-20">
        {experience.map((role) => (
          <RoleEntry key={role.id} role={role} locale={locale} ui={ui} />
        ))}
        <section id="education" aria-labelledby="education-title" className="grid gap-x-12 gap-y-6 border-t border-line py-14 md:py-20 lg:grid-cols-12">
          <h2 id="education-title" className="font-serif text-title lg:col-span-4">
            {ui.education}
          </h2>
          <div className="divide-y divide-line lg:col-span-8">
            {education.map((item) => (
              <EducationEntry key={item.id} education={item} />
            ))}
          </div>
        </section>
        <div className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line pt-8">
          <ArrowLink href={localePath(locale, "/projects/")}>{ui.allProjects}</ArrowLink>
          <ArrowLink href={localePath(locale, "/expertise/")}>{ui.expertise}</ArrowLink>
        </div>
      </Container>
    </>
  );
}
