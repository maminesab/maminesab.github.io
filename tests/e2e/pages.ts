import { pages } from "../../content/pages.ts";
import { profile } from "../../content/profile.ts";
import { projects } from "../../content/projects.ts";

/** Every exported page with its main heading. */
export const exportedPages: { path: string; heading: string }[] = [
  { path: "/", heading: profile.headline },
  ...Object.entries(pages).map(([name, page]) => ({ path: `/${name}/`, heading: page.title })),
  ...projects.filter((project) => project.caseStudy).map(({ slug, title }) => ({ path: `/projects/${slug}/`, heading: title })),
];
