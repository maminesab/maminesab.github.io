import { education } from "@content/education";
import { experience } from "@content/experience";
import { expertise, toolkit } from "@content/expertise";
import { navigation } from "@content/navigation";
import { pages } from "@content/pages";
import { privacy } from "@content/privacy";
import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { site } from "@content/site";
import { ui } from "@content/ui";
import { type Locale, type Raw, resolve } from "@/lib/i18n";
import { type Content, validateContent } from "./validate";

/** Both languages, as written in content/. */
export const rawContent: Raw<Content> = {
  site, profile, navigation, pages, experience, education, projects, expertise, toolkit, privacy, ui,
};

const byLocale: Record<Locale, Content> = {
  en: validateContent(resolve<Content>(rawContent, "en")),
  fr: validateContent(resolve<Content>(rawContent, "fr")),
};

/** All content of one language, checked at build time. Only routes and views import it; components receive props. */
export function contentFor(locale: Locale): Content {
  return byLocale[locale];
}
