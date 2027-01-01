import type { Role, Ui } from "@/lib/content/schemas";
import { formatMonth } from "@/lib/format";

interface RoleProps {
  role: Role;
  locale: string;
  ui: Ui;
}

function Period({ role, locale, ui }: RoleProps) {
  return (
    <p className="text-muted tabular-nums">
      <time dateTime={role.start}>{formatMonth(role.start, locale)}</time>
      {" – "}
      {role.end ? <time dateTime={role.end}>{formatMonth(role.end, locale)}</time> : ui.present}
    </p>
  );
}

/** One line of the career on the home page. */
export function RoleSummary(props: RoleProps) {
  const { role } = props;
  return (
    <article className="grid gap-x-12 gap-y-3 py-7 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h3 className="text-xl font-semibold text-balance">{role.title}</h3>
        <p className="mt-1 text-muted">{role.organization}</p>
        <Period {...props} />
      </div>
      <p className="max-w-[42rem] text-lg leading-relaxed lg:col-span-7">{role.summary}</p>
    </article>
  );
}

/** A role with its responsibilities, grouped by area. */
export function RoleEntry(props: RoleProps) {
  const { role, ui } = props;
  return (
    <article id={role.id} className="grid gap-x-12 gap-y-8 border-t border-line py-14 md:py-20 lg:grid-cols-12">
      <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <h2 className="font-serif text-title text-balance">{role.title}</h2>
        <p className="mt-3">
          {role.location ? `${role.organization}, ${role.location}` : role.organization}
        </p>
        <Period {...props} />
      </div>
      <div className="max-w-[46rem] lg:col-span-8">
        <p className="text-lead">{role.summary}</p>
        {role.outcome && (
          <div className="mt-8 rounded-sm bg-surface p-6">
            <h3 className="font-semibold">{ui.outcome}</h3>
            <p className="mt-2 text-lg leading-relaxed">{role.outcome}</p>
          </div>
        )}
        {role.areas.map((area) => (
          <div key={area.title} className="mt-10">
            <h3 className="text-lg font-semibold">{area.title}</h3>
            <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-control">
              {area.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
