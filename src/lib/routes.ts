import type { Post } from "./content/documents";
import type { Navigation, NavigationItem, Project } from "./content/schemas";

/** Addresses for the sitemap. The blog is listed once it has an article. */
export function publicRoutes(projects: Project[], posts: Pick<Post, "slug">[]): string[] {
  return [
    "/",
    "/projects/",
    ...projects.filter((project) => project.caseStudy).map((project) => `/projects/${project.slug}/`),
    "/experience/",
    "/about/",
    "/skills/",
    "/certifications/",
    "/contact/",
    ...(posts.length > 0 ? ["/blog/", ...posts.map((post) => `/blog/${post.slug}/`)] : []),
  ];
}

/** Hides entries that need published articles while there are none. */
export function visibleNavigation(navigation: Navigation, hasPosts: boolean): { main: NavigationItem[]; more: NavigationItem[] } {
  const visible = (item: NavigationItem) => hasPosts || !item.needsPosts;
  return { main: navigation.main.filter(visible), more: navigation.more.filter(visible) };
}
