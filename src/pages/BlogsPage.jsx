import { useState } from 'react';
import { BlogCard } from '../components/blog/BlogCard';
import { StaggerGrid, StaggerItem } from '../components/common/AnimatedSection';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { PageHeader } from '../components/common/PageHeader';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { blogService } from '../services/blogService';

const BLOG_CATEGORIES = [
  { slug: 'all', label: 'همه مطالب' },
  { slug: 'care', label: 'مراقبت از چرم' },
  { slug: 'craft', label: 'پشت صحنه کارگاه' },
  { slug: 'guide', label: 'راهنمای انتخاب' },
  { slug: 'style', label: 'استایل و پوشش' },
];

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const { data, loading } = useFetchWithFallback(
    () => blogService.getBlogs({ category: activeCategory }),
    [activeCategory],
    { initialData: { items: [] } }
  );

  const posts = data?.items || [];

  return (
    <div>
      <PageHeader
        title="مجله تخصصی کفش گام"
        subtitle="یادداشت‌هایی درباره شناخت چرم طبیعی، آناتومی کفش استاندارد، استایل و نگهداری"
        breadcrumbs={[{ label: 'مجله گام' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="دسته‌بندی مقالات">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat.slug
                  ? 'bg-btn text-btn-fg'
                  : 'border border-line-strong bg-surface text-ink-secondary hover:border-ink'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {loading ? (
            <ProductGridSkeleton count={3} />
          ) : posts.length === 0 ? (
            <div className="border border-line bg-surface p-10 text-center text-sm text-ink-muted">
              مقاله‌ای در این دسته‌بندی یافت نشد.
            </div>
          ) : (
            <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {posts.map((post) => (
                <StaggerItem key={post.id}>
                  <BlogCard post={post} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </div>
    </div>
  );
}
