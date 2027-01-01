import { EvidenceLine } from "@/components/features/evidence-line";
import { TechnologyList } from "@/components/features/technology-list";
import { Document } from "@/components/mdx/document";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { content } from "@/lib/content";
import { readCaseStudies } from "@/lib/content/documents";
import { buildPageMetadata } from "@/lib/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return content.projects.filter((project) => project.caseStudy).map(({ slug }) => ({ slug }));
}

function find(slug: string) {
  const project = content.projects.find((item) => item.slug === slug);
  const study = readCaseStudies().find((item) => item.slug === slug);
  if (!project || !study) throw new Error(`No case study for ${slug}`);
  return { project, study };
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { project, study } = find(slug);
  return buildPageMetadata(content.site, {
    path: `/projects/${slug}/`,
    title: project.title,
    description: study.description,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const { project, study } = find(slug);
  const { default: Body } = await import(`@content/case-studies/${slug}.mdx`);
  return (
    <article>
      <PageHeader title={project.title} introduction={study.description}>
        <EvidenceLine project={project} />
        <div className="mt-6">
          <TechnologyList items={project.technologies} />
        </div>
      </PageHeader>
      <Document headings={study.headings}>
        <Body />
      </Document>
      <Container>
        <div className="grid gap-y-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-x-8">
          {project.aiUse && (
            <>
              <h2 className="text-xl font-medium lg:col-span-3">Use of AI</h2>
              <p className="max-w-[42rem] text-lg leading-relaxed lg:col-span-8">{project.aiUse}</p>
            </>
          )}
          <div className="lg:col-span-8 lg:col-start-4">
            <ArrowLink href="/projects/">All projects</ArrowLink>
          </div>
        </div>
      </Container>
    </article>
  );
}
