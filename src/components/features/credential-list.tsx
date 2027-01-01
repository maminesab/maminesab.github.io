import { ExternalLink } from "@/components/ui/external-link";
import type { Credential } from "@/lib/content/schemas";
import { formatMonth } from "@/lib/format";

const typeLabels: Record<Credential["type"], string> = {
  certification: "Certification",
  certificate: "Certificate",
  "learning-path": "Learning path",
  course: "Course",
  workshop: "Workshop",
};

export function CredentialList({ credentials, locale }: { credentials: Credential[]; locale: string }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {credentials.map((credential) => (
        <li key={credential.id} id={credential.id} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-9">
          <div className="md:col-span-6">
            <h3 className="text-lg font-semibold">{credential.title}</h3>
            <p className="mt-1 text-muted">{credential.issuer}</p>
            {credential.note && <p className="mt-1 text-muted">{credential.note}</p>}
            {credential.verifyUrl && (
              <p className="mt-2">
                <ExternalLink href={credential.verifyUrl}>
                  Verify<span className="sr-only"> {credential.title}</span>
                </ExternalLink>
              </p>
            )}
          </div>
          <p className="font-mono text-sm text-muted md:col-span-3 md:pt-1">
            {typeLabels[credential.type]}
            {credential.date && (
              <>
                <br />
                <time dateTime={credential.date}>{formatMonth(credential.date, locale)}</time>
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
