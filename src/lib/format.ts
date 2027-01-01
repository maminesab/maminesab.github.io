import type { Role } from "./content/schemas";

function format(date: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

/** "2025-09" becomes "Sep 2025". */
export function formatMonth(month: string, locale: string): string {
  return format(`${month}-01`, locale, { month: "short", year: "numeric" });
}

/** "2025-09-03" becomes "September 3, 2025". */
export function formatDay(day: string, locale: string): string {
  return format(day, locale, { dateStyle: "long" });
}

/** The professional title fills roles that have no title of their own. */
export function roleTitle(role: Role, professionalTitle: string | null): string {
  return role.title ?? professionalTitle ?? role.titleFallback ?? role.organization;
}

/** Id of a heading: "How it works" becomes "how-it-works". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
