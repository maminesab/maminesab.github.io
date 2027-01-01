import { ContactLinks } from "@/components/features/contact";
import { ExpertiseSummary } from "@/components/features/expertise";
import { Hero } from "@/components/features/hero";
import { PostList } from "@/components/features/post-list";
import { ProjectFeature } from "@/components/features/project-feature";
import { RoleSummary } from "@/components/features/role-entry";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { type Locale, localePath } from "@/lib/i18n";
import { personJsonLd } from "@/lib/structured-data";

export function HomeView({ locale }: { locale: Locale }) {
  const { site, profile, projects, experience, expertise, ui } = contentFor(locale);
  const to = (path: string) => localePath(locale, path);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd(site, profile, locale) }} />
      <Hero
        profile={profile}
        professionalTitle={site.professionalTitle}
        projects={{ label: ui.viewProjects, href: to("/projects/") }}
        contact={{ label: ui.contact, href: to("/contact/") }}
      />
      <Section id="work" title={ui.selectedWork} action={{ label: ui.allProjects, href: to("/projects/") }}>
        <div className="space-y-20 md:space-y-28">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectFeature key={project.slug} project={project} href={to(`/projects/${project.slug}/`)} ui={ui} />
            ))}
        </div>
      </Section>
      <Section id="experience" title={ui.experience} action={{ label: ui.fullExperience, href: to("/experience/") }}>
        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {experience.map((role) => (
              <RoleSummary key={role.id} role={role} locale={locale} ui={ui} />
            ))}
          </div>
        </Reveal>
      </Section>
      <Section id="expertise" title={ui.expertise} action={{ label: ui.allExpertise, href: to("/expertise/") }}>
        <Reveal>
          <ExpertiseSummary areas={expertise} href={to("/expertise/")} />
        </Reveal>
      </Section>
      <Section id="blog" title={ui.latestArticles} action={{ label: ui.allArticles, href: to("/blog/") }}>
        <Reveal>
          <PostList posts={readPosts(locale).slice(0, 2)} base={to("/blog/")} locale={locale} ui={ui} heading="h3" />
        </Reveal>
      </Section>
      <Section id="contact" title={ui.contact}>
        <p className="mb-8 max-w-[34ch] text-lead">{profile.contactNote}</p>
        <ContactLinks links={profile.links} />
      </Section>
    </>
  );
}
