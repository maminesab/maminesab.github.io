import type { Role } from "@/lib/content/schemas";
import { formatMonth, roleTitle } from "@/lib/format";

interface RoleEntryProps {
  role: Role;
  professionalTitle: string | null;
  locale: string;
}

export function RoleEntry({ role, professionalTitle, locale }: RoleEntryProps) {
  return (
    <article id={role.id} className="grid gap-x-8 gap-y-3 md:grid-cols-9">
      <p className="font-mono text-sm text-muted md:col-span-3 md:pt-1">
        <time dateTime={role.start}>{formatMonth(role.start, locale)}</time>
        {" to "}
        {role.end ? <time dateTime={role.end}>{formatMonth(role.end, locale)}</time> : "present"}
      </p>
      <div className="md:col-span-6">
        <h3 className="text-xl font-semibold">{roleTitle(role, professionalTitle)}</h3>
        <p className="mt-1 text-muted">
          {role.organization}, {role.location}
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-control">
          {role.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
