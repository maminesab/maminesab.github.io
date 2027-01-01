import { SkillList } from "@/components/features/skill-list";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import { slugify } from "@/lib/format";
import { buildPageMetadata } from "@/lib/metadata";
import { resolveSkillGroups } from "@/lib/skills";

const { site, pages, familiarWith } = content;
const page = pages.skills;

export const metadata = buildPageMetadata(site, { path: "/skills/", ...page });

export default function SkillsPage() {
  return (
    <>
      <PageHeader title={page.title} introduction={page.introduction} />
      {resolveSkillGroups(content).map((group) => (
        <Section key={group.title} id={slugify(group.title)} title={group.title}>
          <SkillList skills={group.skills} />
        </Section>
      ))}
      <Section id="familiar-with" title="Also familiar with">
        <p className="max-w-[42rem] text-lg leading-relaxed">{familiarWith.join(", ")}.</p>
        <p className="mt-3 max-w-[42rem] text-muted">These are not yet shown by a project or role on this site.</p>
      </Section>
    </>
  );
}
