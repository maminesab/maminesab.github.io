import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content/schemas";

const statusLabels: Record<Project["status"], string> = {
  released: "Released",
  pilot: "Pilot",
  lab: "Lab",
  archived: "Archived",
};

/** Status, role and proof of a project: what a visitor can trust, and what they can check. */
export function EvidenceLine({ project }: { project: Pick<Project, "status" | "role" | "evidence" | "title"> }) {
  const { status, role, evidence, title } = project;
  const released = status === "released";
  return (
    <dl className="grid gap-x-7 gap-y-3 border-l-2 border-line pl-4 font-mono text-sm sm:grid-cols-[repeat(3,auto)] sm:justify-start">
      <div>
        <dt className="text-muted">Status</dt>
        <dd className="mt-1 flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`size-2.5 rounded-full border ${released ? "border-signal bg-signal" : "border-muted"}`}
          />
          {statusLabels[status]}
        </dd>
      </div>
      <div>
        <dt className="text-muted">Role</dt>
        <dd className="mt-1">{role}</dd>
      </div>
      <div>
        <dt className="text-muted">Proof</dt>
        <dd className="mt-1">
          {evidence.kind === "public" ? (
            <a href={evidence.url} className="inline-flex items-center gap-1 text-link">
              {evidence.label}
              <span className="sr-only"> of {title}</span>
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
