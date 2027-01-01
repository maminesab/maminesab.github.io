import { CredentialList } from "@/components/features/credential-list";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import type { Credential } from "@/lib/content/schemas";
import { buildPageMetadata } from "@/lib/metadata";

const { site, pages, credentials } = content;
const page = pages.certifications;

const groups: { id: string; title: string; types: Credential["type"][] }[] = [
  { id: "certificates", title: "Certificates", types: ["certification", "certificate"] },
  { id: "learning-paths", title: "Learning paths", types: ["learning-path"] },
  { id: "courses", title: "Courses and workshops", types: ["course", "workshop"] },
];

export const metadata = buildPageMetadata(site, { path: "/certifications/", ...page });

export default function CertificationsPage() {
  return (
    <>
      <PageHeader title={page.title} introduction={page.introduction} />
      {groups.map((group) => (
        <Section key={group.id} id={group.id} title={group.title}>
          <CredentialList
            credentials={credentials.filter((credential) => group.types.includes(credential.type))}
            locale={site.locale}
          />
        </Section>
      ))}
    </>
  );
}
