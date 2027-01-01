import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // Two root layouts, one for each language, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
  // Ignore lockfiles in parent folders.
  turbopack: { root: import.meta.dirname },
};

// Turbopack needs plugins as names, not as functions.
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-frontmatter", "remark-gfm"] },
});

export default withMDX(nextConfig);
