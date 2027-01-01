import localFont from "next/font/local";

// Self-hosted from npm packages, so neither the build nor the visitor contacts a font service.
export const serif = localFont({
  src: "../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2",
  weight: "200 900",
  variable: "--font-source-serif",
  display: "swap",
});

export const sans = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
});

export const mono = localFont({
  src: "../../node_modules/@fontsource-variable/spline-sans-mono/files/spline-sans-mono-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-spline-mono",
  display: "swap",
  // Only the case studies contain code.
  preload: false,
});

export const fontVariables = `${serif.variable} ${sans.variable} ${mono.variable}`;
