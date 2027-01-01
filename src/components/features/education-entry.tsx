import type { Education } from "@/lib/content/schemas";

export function EducationEntry({ education }: { education: Education }) {
  return (
    <article className="grid gap-x-8 gap-y-1 py-6 first:pt-0 last:pb-0 md:grid-cols-12 md:items-baseline">
      <div className="md:col-span-9">
        <h3 className="text-xl font-semibold">{education.title}</h3>
        <p className="mt-1 text-muted">{education.institution}</p>
      </div>
      <p className="text-muted tabular-nums md:col-span-3 md:text-right">
        {education.startYear} – {education.endYear}
      </p>
    </article>
  );
}
