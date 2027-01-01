import { ArrowUpRight } from "lucide-react";
import type { Project, Ui } from "@/lib/content/schemas";

interface EvidenceLineProps {
  project: Pick<Project, "status" | "role" | "evidence" | "title">;
  ui: Ui;
}

/** Status, role and evidence of a project: how mature it is, and what a visitor can check. */
export function EvidenceLine({ project: { status, role, evidence, title }, ui }: EvidenceLineProps) {
  return (
    <dl className="grid gap-x-10 gap-y-3 sm:grid-cols-[repeat(3,auto)] sm:justify-start">
      <div>
        <dt className="text-sm text-muted">{ui.status}</dt>
        <dd className="mt-0.5">{ui.statuses[status]}</dd>
      </div>
      <div>
        <dt className="text-sm text-muted">{ui.role}</dt>
        <dd className="mt-0.5">{role}</dd>
      </div>
      <div>
        <dt className="text-sm text-muted">{ui.evidence}</dt>
        <dd className="mt-0.5">
          {evidence.kind === "public" ? (
            <a href={evidence.url} className="inline-flex items-center gap-1 text-link">
              {evidence.label}
              <span className="sr-only">
                {" "}
                {ui.of} {title}
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ) : (
            evidence.label
          )}
        </dd>
      </div>
    </dl>
  );
}
