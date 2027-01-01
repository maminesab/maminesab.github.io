import { ExpertiseArea } from "@/components/features/expertise";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import { resolveExpertise } from "@/lib/expertise";
import type { Locale } from "@/lib/i18n";

export function ExpertiseView({ locale }: { locale: Locale }) {
  const content = contentFor(locale);
  const { pages, toolkit, ui } = content;
  return (
    <>
      <PageHeader title={pages.expertise.title} introduction={pages.expertise.introduction} />
      <Container className="pb-10">
        {resolveExpertise(content, locale).map((area) => (
          <ExpertiseArea key={area.id} area={area} ui={ui} />
        ))}
      </Container>
      <Section id="toolkit" title={ui.toolkit}>
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.map((group) => (
            <div key={group.title}>
              <dt className="font-semibold">{group.title}</dt>
              <dd className="mt-3">
                <ul className="space-y-1.5 text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
