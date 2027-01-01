import type { Portrait as PortraitData } from "@/lib/content/schemas";

interface PortraitProps {
  portrait: PortraitData;
  /** Display width, so that the browser picks the right file. */
  sizes: string;
  /** true when it is visible without scrolling */
  priority?: boolean;
}

export function Portrait({ portrait: { alt, large, small }, sizes, priority = false }: PortraitProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static export has no image server; the two sizes are prepared files
    <img
      src={small.src}
      srcSet={`${small.src} ${small.width}w, ${large.src} ${large.width}w`}
      sizes={sizes}
      width={large.width}
      height={large.height}
      alt={alt}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className="h-auto w-full rounded-sm bg-surface"
    />
  );
}
