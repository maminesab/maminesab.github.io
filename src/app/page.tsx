import { Contact } from "@/components/features/contact";
import { DefinitionGrid } from "@/components/features/definition-grid";
import { Hero } from "@/components/features/hero";
import { ProjectEntry } from "@/components/features/project-entry";
import { ProjectFeature } from "@/components/features/project-feature";
import { RoleEntry } from "@/components/features/role-entry";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import type { FeaturedProject } from "@/lib/content/schemas";
import { buildPageMetadata } from "@/lib/metadata";
import { personJsonLd } from "@/lib/structured-data";

const { site, profile, projects, experience, focusAreas } = content;
const featured = projects.filter((project): project is FeaturedProject => project.featured !== undefined);
const others = projects.filter((project) => project.featured === undefined);

export const metadata = buildPageMetadata(site, { path: "/" });

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd(site, profile) }} />
      <Hero
        headline={profile.headline}
        introduction={profile.introduction}
        location={profile.location}
        professionalTitle={site.professionalTitle}
      />
      <Section id="projects" title="Projects">
        {featured.map((project) => (
          <ProjectFeature key={project.slug} project={project} />
        ))}
        <Reveal>
          <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-line pt-12 md:grid-cols-2">
            {others.map((project) => (
              <ProjectEntry key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
        <div className="mt-12">
          <ArrowLink href="/projects/">All projects</ArrowLink>
        </div>
      </Section>
      <Section id="experience" title="Experience">
        <Reveal>
          <div className="space-y-14">
            {experience.map((role) => (
              <RoleEntry
                key={role.id}
                role={role}
                professionalTitle={site.professionalTitle}
                locale={site.locale}
              />
            ))}
          </div>
        </Reveal>
        <div className="mt-12">
          <ArrowLink href="/experience/">Experience and education</ArrowLink>
        </div>
      </Section>
      <Section id="focus" title="Focus">
        <Reveal>
          <DefinitionGrid items={focusAreas} />
        </Reveal>
      </Section>
      <Section id="contact" title="Contact">
        <Contact note={profile.contactNote} links={profile.links} />
      </Section>
    </>
  );
}
