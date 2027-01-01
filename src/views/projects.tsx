import { ProjectEntry } from "@/components/features/project-entry";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import { projectKinds } from "@/lib/content/schemas";
import { type Locale, localePath } from "@/lib/i18n";

export function ProjectsView({ locale }: { locale: Locale }) {
  const { pages, projects, ui } = contentFor(locale);
  return (
    <>
      <PageHeader title={pages.projects.title} introduction={pages.projects.introduction} />
      {projectKinds.map((kind) => (
        <Section key={kind} id={kind} title={ui.kinds[kind]} quiet>
          <div className="divide-y divide-line">
            {projects
              .filter((project) => project.kind === kind)
              .map((project) => (
                <ProjectEntry key={project.slug} project={project} href={localePath(locale, `/projects/${project.slug}/`)} ui={ui} />
              ))}
          </div>
        </Section>
      ))}
    </>
  );
}
