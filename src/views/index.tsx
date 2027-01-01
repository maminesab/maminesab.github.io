import type { Metadata } from "next";
import type { ReactElement } from "react";
import { contentFor } from "@/lib/content";
import { readCaseStudies, readPosts } from "@/lib/content/documents";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";
import { publicPaths } from "@/lib/routes";
import { AboutView } from "./about";
import { ArticleView } from "./article";
import { BlogView } from "./blog";
import { CaseStudyView } from "./case-study";
import { ContactView } from "./contact";
import { ExperienceView } from "./experience";
import { ExpertiseView } from "./expertise";
import { FeedbackView } from "./feedback";
import { HomeView } from "./home";
import { ProjectsView } from "./projects";

export interface PageProps {
  params: Promise<{ path?: string[] }>;
}

const views = {
  projects: ProjectsView,
  experience: ExperienceView,
  expertise: ExpertiseView,
  blog: BlogView,
  about: AboutView,
  contact: ContactView,
  feedback: FeedbackView,
};

/** The same pages for both languages, so neither can miss one. */
export function staticPaths(): { path: string[] }[] {
  return publicPaths(contentFor("en").projects, readPosts("en")).map((path) => ({ path: path.split("/").filter(Boolean) }));
}

export function pageFor(locale: Locale, segments: string[] = []): { metadata: Metadata; view: ReactElement } {
  const { site, pages, projects } = contentFor(locale);
  const [name, slug] = segments;
  if (!name) return { metadata: buildPageMetadata(site, locale, { path: "/" }), view: <HomeView locale={locale} /> };

  if (name === "projects" && slug) {
    const project = projects.find((item) => item.slug === slug);
    const study = readCaseStudies(locale).find((item) => item.slug === slug);
    if (!project || !study) throw new Error(`No case study in ${locale} for ${slug}`);
    return {
      metadata: buildPageMetadata(site, locale, {
        path: `/projects/${slug}/`,
        title: project.title,
        description: study.description,
      }),
      view: <CaseStudyView locale={locale} project={project} study={study} />,
    };
  }

  if (name === "blog" && slug) {
    const post = readPosts(locale).find((item) => item.slug === slug);
    if (!post) throw new Error(`No article in ${locale} for ${slug}`);
    const { title, description, date: published } = post;
    return {
      metadata: buildPageMetadata(site, locale, { path: `/blog/${slug}/`, title, description, published }),
      view: <ArticleView locale={locale} post={post} />,
    };
  }

  const key = name as keyof typeof views;
  const View = views[key];
  const { title, description } = pages[key];
  return {
    metadata: buildPageMetadata(site, locale, { path: `/${name}/`, title, description }),
    view: <View locale={locale} />,
  };
}
