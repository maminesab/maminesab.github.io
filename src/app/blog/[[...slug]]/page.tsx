import { PostList } from "@/components/features/post-list";
import { PostMeta } from "@/components/features/post-meta";
import { Document } from "@/components/mdx/document";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { content } from "@/lib/content";
import { type Post, readPosts, visiblePosts } from "@/lib/content/documents";
import { buildPageMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/structured-data";

// One route for the list and the articles: a static export fails for an article route without any article.

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export const dynamicParams = false;

const { site, pages } = content;
const posts = visiblePosts(readPosts());

export function generateStaticParams() {
  return [{ slug: [] }, ...posts.map((post) => ({ slug: [post.slug] }))];
}

async function findPost(params: Props["params"]): Promise<Post | undefined> {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug?.[0]);
}

export async function generateMetadata({ params }: Props) {
  const post = await findPost(params);
  if (!post) return buildPageMetadata(site, { path: "/blog/", ...pages.blog, index: posts.length > 0 });
  const { slug, title, description, draft } = post;
  return buildPageMetadata(site, { path: `/blog/${slug}/`, title, description, index: !draft });
}

export default async function BlogPage({ params }: Props) {
  const post = await findPost(params);
  return post ? <Article post={post} /> : <ArticleList />;
}

function ArticleList() {
  return (
    <>
      <PageHeader title={pages.blog.title} introduction={pages.blog.introduction} />
      <Container>
        <div className="border-t border-line py-14 md:py-20">
          <PostList posts={posts} locale={site.locale} />
          <p className="mt-10">
            {posts.length > 0 ? (
              <a href="/feed.xml" className="text-link">
                RSS feed
              </a>
            ) : (
              <ArrowLink href="/projects/">See the projects</ArrowLink>
            )}
          </p>
        </div>
      </Container>
    </>
  );
}

async function Article({ post }: { post: Post }) {
  const { default: Body } = await import(`@content/blog/${post.slug}.mdx`);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd(site, post) }} />
      <PageHeader title={post.title} introduction={post.description}>
        <PostMeta post={post} locale={site.locale} />
      </PageHeader>
      <Document headings={post.headings}>
        <Body />
      </Document>
    </article>
  );
}
