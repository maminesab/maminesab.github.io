import type { Navigation } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

export const navigation: Raw<Navigation> = [
  { label: { en: "Projects", fr: "Projets" }, href: "/projects/" },
  { label: { en: "Experience", fr: "Expérience" }, href: "/experience/" },
  { label: { en: "Expertise", fr: "Expertise" }, href: "/expertise/" },
  { label: { en: "Blog", fr: "Blog" }, href: "/blog/" },
  { label: { en: "About", fr: "À propos" }, href: "/about/" },
  { label: { en: "Contact", fr: "Contact" }, href: "/contact/" },
];
