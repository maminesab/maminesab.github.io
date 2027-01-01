import { credentials } from "@content/credentials";
import { experience, education } from "@content/experience";
import { navigation } from "@content/navigation";
import { focusAreas, profile } from "@content/profile";
import { pages } from "@content/pages";
import { projects } from "@content/projects";
import { site } from "@content/site";
import { familiarWith, skillGroups } from "@content/skills";
import { validateContent } from "./validate";

/** All content of the site, checked at build time. Only routes import it; components receive props. */
export const content = validateContent({
  site,
  profile,
  navigation,
  pages,
  experience,
  education,
  projects,
  focusAreas,
  credentials,
  skillGroups,
  familiarWith,
});
