import Link from "next/link";
import type { Post } from "@/lib/content/documents";
import { PostMeta } from "./post-meta";

export function PostList({ posts, locale }: { posts: Post[]; locale: string }) {
  if (posts.length === 0) {
    return <p className="text-lg">No articles have been published yet.</p>;
  }
  return (
    <ul className="space-y-14">
      {posts.map((post) => (
        <li key={post.slug}>
          <article>
            <h2 className="text-2xl font-semibold">
              <Link href={`/blog/${post.slug}/`} className="text-link">
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-[42rem] leading-relaxed">{post.description}</p>
            <div className="mt-3">
              <PostMeta post={post} locale={locale} />
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
