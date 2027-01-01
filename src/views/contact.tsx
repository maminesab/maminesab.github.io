import { ContactLinks } from "@/components/features/contact";
import { ExternalLink } from "@/components/ui/external-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function ContactView({ locale }: { locale: Locale }) {
  const { pages, profile, ui } = contentFor(locale);
  return (
    <>
      <PageHeader title={pages.contact.title} introduction={pages.contact.introduction}>
        <ContactLinks links={profile.links} />
      </PageHeader>
      <Section id="reports" title={ui.projectReports}>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {profile.contactTopics.map((topic) => (
            <div key={topic.title}>
              <h3 className="text-xl font-semibold">{topic.title}</h3>
              <p className="mt-2 mb-3 max-w-[42rem] leading-relaxed text-muted">{topic.text}</p>
              <ExternalLink href={topic.link.url}>{topic.link.label}</ExternalLink>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
