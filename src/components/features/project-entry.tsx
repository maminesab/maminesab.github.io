import type { Project } from "@/lib/content/schemas";
import { ArrowLink } from "@/components/ui/arrow-link";
import { EvidenceLine } from "./evidence-line";
import { TechnologyList } from "./technology-list";

interface ProjectEntryProps {
  project: Project;
  /** Level of the heading, so that the outline of the page stays correct. */
  heading?: "h2" | "h3";
}

export function ProjectEntry({ project, heading: Heading = "h3" }: ProjectEntryProps) {
  return (
    <article id={project.slug} className="flex h-full flex-col gap-4">
      <Heading className="text-2xl font-semibold">{project.title}</Heading>
      <p className="max-w-[42rem] leading-relaxed">{project.summary}</p>
      <TechnologyList items={project.technologies} />
      <div className="mt-auto pt-2">
        <EvidenceLine project={project} />
      </div>
      {project.caseStudy && <ArrowLink href={`/projects/${project.slug}/`}>Read the case study</ArrowLink>}
    </article>
  );
}
