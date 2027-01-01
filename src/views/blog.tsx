import { PostList } from "@/components/features/post-list";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { contentFor } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { type Locale, localePath } from "@/lib/i18n";

export function BlogView({ locale }: { locale: Locale }) {
  const { pages, ui } = contentFor(locale);
  return (
    <>
      <PageHeader title={pages.blog.title} introduction={pages.blog.introduction} />
      <Container className="pb-20 md:pb-28">
        <PostList posts={readPosts(locale)} base={localePath(locale, "/blog/")} locale={locale} ui={ui} />
        <p className="mt-8">
          <a href={localePath(locale, "/feed.xml")} className="text-link">
            {ui.feed}
          </a>
        </p>
      </Container>
    </>
  );
}
