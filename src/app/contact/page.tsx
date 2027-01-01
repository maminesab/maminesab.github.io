import { ContactLinks } from "@/components/features/contact";
import { ExternalLink } from "@/components/ui/external-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

const { site, pages, profile } = content;
const page = pages.contact;

export const metadata = buildPageMetadata(site, { path: "/contact/", ...page });

export default function ContactPage() {
  return (
    <>
      <PageHeader title={page.title} introduction={page.introduction}>
        <ContactLinks links={profile.links} />
      </PageHeader>
      <Section id="project-reports" title="Project reports">
        <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {profile.contactTopics.map((topic) => (
            <li key={topic.title}>
              <h3 className="text-xl font-semibold">{topic.title}</h3>
              <p className="mt-2 mb-3 max-w-[32rem] leading-relaxed text-muted">{topic.text}</p>
              <ExternalLink href={topic.link.url}>{topic.link.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
