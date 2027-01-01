import type { Project } from "./content/schemas.ts";

/** Every page, without the language. */
export function publicPaths(projects: Pick<Project, "slug" | "caseStudy">[], posts: { slug: string }[]): string[] {
  return [
    "/",
    "/projects/",
    ...projects.filter((project) => project.caseStudy).map((project) => `/projects/${project.slug}/`),
    "/experience/",
    "/expertise/",
    "/blog/",
    ...posts.map((post) => `/blog/${post.slug}/`),
    "/about/",
    "/contact/",
    "/feedback/",
  ];
}
