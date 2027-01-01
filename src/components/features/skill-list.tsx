import Link from "next/link";
import type { ResolvedSkill } from "@/lib/skills";

/** Skills with links to the work that shows them. */
export function SkillList({ skills }: { skills: ResolvedSkill[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {skills.map((skill) => (
        <div key={skill.name} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-9">
          <dt className="font-semibold md:col-span-4">{skill.name}</dt>
          <dd className="text-muted md:col-span-5">
            {skill.sources.length === 0 ? (
              "Professional experience"
            ) : (
              <ul className="space-y-1">
                {skill.sources.map((source) => (
                  <li key={source.href}>
                    <Link href={source.href} className="text-link">
                      {source.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
