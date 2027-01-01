import Link from "next/link";
import type { Expertise, Ui } from "@/lib/content/schemas";
import type { ResolvedExpertise } from "@/lib/expertise";

/** The areas on the home page, each leading to its details. */
export function ExpertiseSummary({ areas, href }: { areas: Expertise[]; href: string }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {areas.map((area) => (
        <li key={area.id} className="grid gap-x-12 gap-y-1 py-5 lg:grid-cols-12 lg:items-baseline">
          <h3 className="font-serif text-2xl lg:col-span-5">
            <Link href={`${href}#${area.id}`} className="transition-colors hover:text-accent">
              {area.title}
            </Link>
          </h3>
          <p className="max-w-[42rem] leading-relaxed text-muted lg:col-span-7">{area.summary}</p>
        </li>
      ))}
    </ul>
  );
}

/** One area with what was done in it, and links to the work that shows it. */
export function ExpertiseArea({ area, ui }: { area: ResolvedExpertise; ui: Ui }) {
  return (
    <section id={area.id} aria-labelledby={`${area.id}-title`} className="grid gap-x-12 gap-y-6 border-t border-line py-12 md:py-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 id={`${area.id}-title`} className="font-serif text-title text-balance">
          {area.title}
        </h2>
        <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-muted">{area.summary}</p>
      </div>
      <div className="max-w-[46rem] lg:col-span-7">
        <ul className="list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-control">
          {area.practice.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">{ui.shownIn}</p>
        <ul className="mt-1 flex flex-wrap gap-x-6">
          {area.sources.map((source) => (
            <li key={source.href}>
              <Link href={source.href} className="inline-block py-1.5 text-link">
                {source.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
