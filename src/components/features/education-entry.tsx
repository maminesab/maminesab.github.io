import type { Education } from "@/lib/content/schemas";

export function EducationEntry({ education }: { education: Education }) {
  return (
    <article className="grid gap-x-8 gap-y-3 md:grid-cols-9">
      <p className="font-mono text-sm text-muted md:col-span-3 md:pt-1">
        {education.startYear} to {education.endYear}
      </p>
      <div className="md:col-span-6">
        <h3 className="text-xl font-semibold">{education.title}</h3>
        <p className="mt-1 text-muted">{education.institution}</p>
      </div>
    </article>
  );
}
