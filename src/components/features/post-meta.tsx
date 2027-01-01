import type { Post } from "@/lib/content/documents";
import { formatDay } from "@/lib/format";

export function PostMeta({ post, locale }: { post: Post; locale: string }) {
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-muted">
      {post.draft && <span className="text-ink">Draft, not published</span>}
      {post.date && <time dateTime={post.date}>{formatDay(post.date, locale)}</time>}
      <span>{post.minutes} min read</span>
      <span>{post.tags.join(", ")}</span>
    </p>
  );
}
