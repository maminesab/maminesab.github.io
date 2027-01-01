import type { Navigation } from "../src/lib/content/schemas.ts";

export const navigation: Navigation = {
  main: [
    { label: "Projects", href: "/projects/" },
    { label: "Experience", href: "/experience/" },
    { label: "About", href: "/about/" },
    { label: "Blog", href: "/blog/", needsPosts: true },
    { label: "Contact", href: "/contact/" },
  ],
  more: [
    { label: "Skills", href: "/skills/" },
    { label: "Certifications", href: "/certifications/" },
  ],
};
