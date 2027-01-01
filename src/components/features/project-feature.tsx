import { Flow } from "@/components/mdx/flow";
import { ArrowLink } from "@/components/ui/arrow-link";
import type { Project, Ui } from "@/lib/content/schemas";
import { EvidenceLine } from "./evidence-line";
import { Screenshot } from "./screenshot";
import { TitledList } from "./titled-list";

interface ProjectFeatureProps {
  project: Project;
  href: string;
  ui: Ui;
}

/** A main project on the home page: what it does, how it looks or works, and what can be checked. */
export function ProjectFeature({ project, href, ui }: ProjectFeatureProps) {
  return (
    <article>
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
        <h3 className="font-serif text-title text-balance lg:col-span-5">{project.title}</h3>
        <p className="max-w-[42rem] text-lg leading-relaxed text-muted lg:col-span-7">{project.summary}</p>
      </div>
      <div className="mt-8">
        {project.screenshot ? <Screenshot screenshot={project.screenshot} /> : project.flow && <Flow {...project.flow} />}
      </div>
      <div className="mt-10">
        <TitledList items={project.points} columns={3} />
      </div>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <EvidenceLine project={project} ui={ui} />
        <ArrowLink href={href} label={`${ui.readCaseStudy}: ${project.title}`}>
          {ui.readCaseStudy}
        </ArrowLink>
      </div>
      {project.aiUse && (
        <p className="mt-6 max-w-[52rem] text-sm leading-relaxed text-muted">
          <span className="block text-ink">{ui.useOfAi}</span> {project.aiUse}
        </p>
      )}
    </article>
  );
}
