import { PostMeta } from "@/components/features/post-list";
import { Document } from "@/components/mdx/document";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { contentFor } from "@/lib/content";
import type { Post } from "@/lib/content/documents";
import { type Locale, localePath } from "@/lib/i18n";
import { articleJsonLd } from "@/lib/structured-data";
import { mdxComponents } from "@/mdx-components";

export async function ArticleView({ locale, post }: { locale: Locale; post: Post }) {
  const { site, ui } = contentFor(locale);
  const { default: Body } = await import(`@content/blog/${post.slug}.${locale}.mdx`);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd(site, post, locale) }} />
      <PageHeader title={post.title} introduction={post.description}>
        <p className="mb-1">{site.name}</p>
        <PostMeta post={post} locale={locale} ui={ui} />
      </PageHeader>
      <Document headings={post.headings} label={ui.onThisPage}>
        <Body components={mdxComponents(ui)} />
        {post.aiAssisted && <p className="mt-16 max-w-[42rem] border-t border-line pt-6 text-muted">{ui.aiAssistedArticle}</p>}
      </Document>
      <Container className="pb-20">
        <ArrowLink href={localePath(locale, "/blog/")}>{ui.allArticles}</ArrowLink>
      </Container>
    </article>
  );
}
