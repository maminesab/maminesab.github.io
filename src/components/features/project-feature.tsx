import { ArrowLink } from "@/components/ui/arrow-link";
import type { FeaturedProject } from "@/lib/content/schemas";
import { EvidenceLine } from "./evidence-line";
import { Screenshot } from "./screenshot";
import { TechnologyList } from "./technology-list";

/** The main project: what it does, how it looks, why it can be trusted, and its limits. */
export function ProjectFeature({ project }: { project: FeaturedProject }) {
  const { points, limits, screenshot } = project.featured;
  return (
    <article>
      <h3 className="wide text-title font-semibold">{project.title}</h3>
      <p className="mt-4 max-w-[42rem] text-lg leading-relaxed">{project.summary}</p>
      <div className="mt-4">
        <TechnologyList items={project.technologies} />
      </div>
      <div className="mt-10">
        <Screenshot screenshot={screenshot} />
      </div>
      <dl className="mt-10 grid gap-8 md:grid-cols-3">
        {points.map((point) => (
          <div key={point.title}>
            <dt className="font-semibold">{point.title}</dt>
            <dd className="mt-2 leading-relaxed text-muted">{point.text}</dd>
          </div>
        ))}
      </dl>
      <dl className="mt-10 space-y-3 leading-relaxed text-muted">
        <div>
          <dt className="inline text-ink">Limits:</dt> <dd className="inline">{limits}</dd>
        </div>
        {project.aiUse && (
          <div>
            <dt className="inline text-ink">Use of AI:</dt> <dd className="inline">{project.aiUse}</dd>
          </div>
        )}
      </dl>
      <div className="mt-8">
        <EvidenceLine project={project} />
      </div>
      {project.caseStudy && (
        <div className="mt-6">
          <ArrowLink href={`/projects/${project.slug}/`}>Read the case study</ArrowLink>
        </div>
      )}
    </article>
  );
}
