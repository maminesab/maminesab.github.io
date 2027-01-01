import type { Screenshot as ScreenshotData } from "@/lib/content/schemas";

export function Screenshot({ screenshot }: { screenshot: ScreenshotData }) {
  const { wide, narrow, alt, caption } = screenshot;
  return (
    <figure>
      <picture>
        <source media="(min-width: 48rem)" srcSet={wide.src} width={wide.width} height={wide.height} />
        <img
          src={narrow.src}
          width={narrow.width}
          height={narrow.height}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-sm border border-line"
        />
      </picture>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
