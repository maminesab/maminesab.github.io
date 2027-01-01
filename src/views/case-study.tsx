import { EvidenceLine } from "@/components/features/evidence-line";
import { TopicList } from "@/components/features/topic-list";
import { Document } from "@/components/mdx/document";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { contentFor } from "@/lib/content";
import type { CaseStudy } from "@/lib/content/documents";
import type { Project } from "@/lib/content/schemas";
import { type Locale, localePath } from "@/lib/i18n";
import { mdxComponents } from "@/mdx-components";

interface CaseStudyViewProps {
  locale: Locale;
  project: Project;
  study: CaseStudy;
}

export async function CaseStudyView({ locale, project, study }: CaseStudyViewProps) {
  const { ui } = contentFor(locale);
  const { default: Body } = await import(`@content/case-studies/${project.slug}.${locale}.mdx`);
  return (
    <article>
      <PageHeader title={project.title} introduction={study.description}>
        <EvidenceLine project={project} ui={ui} />
        <div className="mt-6">
          <TopicList items={project.topics} label={ui.topics} />
        </div>
      </PageHeader>
      <Document headings={study.headings} label={ui.onThisPage}>
        <Body components={mdxComponents(ui)} />
        {project.aiUse && (
          <aside className="mt-16 max-w-[42rem] border-t border-line pt-6 leading-relaxed text-muted">
            <p className="font-semibold text-ink">{ui.useOfAi}</p>
            <p className="mt-2">{project.aiUse}</p>
          </aside>
        )}
      </Document>
      <Container className="pb-20">
        <ArrowLink href={localePath(locale, "/projects/")}>{ui.allProjects}</ArrowLink>
      </Container>
    </article>
  );
}
