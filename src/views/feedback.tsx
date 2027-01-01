import { FeedbackForm } from "@/components/features/feedback-form";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function FeedbackView({ locale }: { locale: Locale }) {
  const { site, pages, privacy, ui } = contentFor(locale);
  return (
    <>
      <PageHeader title={pages.feedback.title} introduction={pages.feedback.introduction} />
      {site.feedbackForm && (
        <Section id="form" title={ui.feedback.title}>
          <FeedbackForm form={site.feedbackForm} labels={ui.feedback} />
        </Section>
      )}
      <Section id="privacy" title={ui.feedback.privacy}>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {privacy.map(({ title, text }) => (
            <div key={title}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 max-w-[42rem] leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
