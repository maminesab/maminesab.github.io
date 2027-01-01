import { ProjectEntry } from "@/components/features/project-entry";
import { Screenshot } from "@/components/features/screenshot";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { content } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

const { site, pages, projects } = content;
const page = pages.projects;

export const metadata = buildPageMetadata(site, { path: "/projects/", ...page });

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title={page.title} introduction={page.introduction} />
      <Container>
        {projects.map((project) => (
          <div key={project.slug} className="grid gap-x-8 gap-y-8 border-t border-line py-12 md:py-16 lg:grid-cols-2">
            <ProjectEntry project={project} heading="h2" />
            {project.featured && <Screenshot screenshot={project.featured.screenshot} />}
          </div>
        ))}
      </Container>
    </>
  );
}
