import { ArrowLink } from "@/components/ui/arrow-link";
import type { Project, Ui } from "@/lib/content/schemas";
import { EvidenceLine } from "./evidence-line";
import { TitledList } from "./titled-list";
import { TopicList } from "./topic-list";

interface ProjectEntryProps {
  project: Project;
  /** Address of the case study */
  href: string;
  ui: Ui;
}

export function ProjectEntry({ project, href, ui }: ProjectEntryProps) {
  return (
    <article id={project.slug} className="grid gap-x-12 gap-y-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h3 className="font-serif text-title text-balance">{project.title}</h3>
        <p className="mt-4 max-w-[42rem] text-lg leading-relaxed">{project.summary}</p>
        {project.caseStudy && (
          <div className="mt-4">
            <ArrowLink href={href} label={`${ui.readCaseStudy}: ${project.title}`}>
          {ui.readCaseStudy}
        </ArrowLink>
          </div>
        )}
      </div>
      <div className="space-y-8 lg:col-span-7">
        <TitledList items={project.points} columns={project.points.length === 3 ? 3 : 2} />
        <TopicList items={project.topics} label={ui.topics} />
        <EvidenceLine project={project} ui={ui} />
      </div>
    </article>
  );
}
