import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BlogCard } from '../components/blog/BlogCard';
import { PageLoadingSkeleton } from '../components/common/LoadingSkeleton';
import { SafeHtml } from '../components/common/SafeHtml';
import { SmartImage } from '../components/common/SmartImage';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { blogService } from '../services/blogService';
import { formatJalaliDate, toPersianDigits } from '../utils/formatters';

export default function BlogDetailPage() {
  const { slug } = useParams();

  const { data: post, loading } = useFetchWithFallback(
    () => blogService.getBlogBySlug(slug),
    [slug]
  );

  const { data: allBlogsData } = useFetchWithFallback(
    () => blogService.getBlogs({ pageSize: 4 }),
    [slug],
    { initialData: { items: [] } }
  );

  if (loading) {
    return <PageLoadingSkeleton />;
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-ink">مقاله مورد نظر یافت نشد</h1>
        <Link
          to="/blogs"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-btn px-5 py-2.5 text-sm font-medium text-btn-fg"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>بازگشت به مجله گام</span>
        </Link>
      </div>
    );
  }

  const relatedPosts = (allBlogsData?.items || [])
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 flex items-center gap-2 text-xs text-ink-muted">
        <Link to="/" className="hover:text-ink">خانه</Link>
        <span aria-hidden="true">/</span>
        <Link to="/blogs" className="hover:text-ink">مجله گام</Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-ink">{post.title}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <span className="font-semibold text-accent">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(post.readingTimeMinutes)} دقیقه مطالعه</span>
          {post.publishedAt && (
            <>
              <span aria-hidden="true">·</span>
              <span>{formatJalaliDate(post.publishedAt)}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>نویسنده: {post.authorName}</span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold leading-snug text-ink sm:text-4xl">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {post.excerpt}
          </p>
        )}
      </header>

      <div className="mt-8 aspect-[16/9] overflow-hidden border border-line bg-surface-muted">
        <SmartImage
          src={post.coverImageUrl}
          alt={post.title}
          loading="eager"
          className="h-full w-full object-cover"
        />
      </div>

      <SafeHtml
        html={post.bodyHtml}
        className="mt-10 space-y-5 text-base leading-8 text-ink-secondary [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-ink"
      />

      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="text-xl font-bold text-ink">مطالب مرتبط</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {relatedPosts.map((item) => (
              <BlogCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
