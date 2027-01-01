import Link from "next/link";
import type { Post } from "@/lib/content/documents";
import type { Ui } from "@/lib/content/schemas";
import { formatDay } from "@/lib/format";

interface PostMetaProps {
  post: Post;
  locale: string;
  ui: Ui;
}

export function PostMeta({ post, locale, ui }: PostMetaProps) {
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1 text-muted">
      <time dateTime={post.date}>{formatDay(post.date, locale)}</time>
      <span>
        {post.minutes} {ui.minutesToRead}
      </span>
      <span>{post.tags.join(", ")}</span>
    </p>
  );
}

interface PostListProps {
  posts: Post[];
  /** Address of the blog */
  base: string;
  locale: string;
  ui: Ui;
  /** Level of the titles, so that the outline of the page stays correct */
  heading?: "h2" | "h3";
}

export function PostList({ posts, base, locale, ui, heading: Heading = "h2" }: PostListProps) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <article className="grid gap-x-12 gap-y-3 py-8 lg:grid-cols-12">
            <Heading className="font-serif text-title text-balance lg:col-span-5">
              <Link href={`${base}${post.slug}/`} className="transition-colors hover:text-accent">
                {post.title}
              </Link>
            </Heading>
            <div className="lg:col-span-7">
              <p className="max-w-[42rem] text-lg leading-relaxed">{post.description}</p>
              <div className="mt-3">
                <PostMeta post={post} locale={locale} ui={ui} />
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
