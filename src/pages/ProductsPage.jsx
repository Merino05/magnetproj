import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StaggerGrid, StaggerItem } from '../components/common/AnimatedSection';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { PageHeader } from '../components/common/PageHeader';
import { ProductCard } from '../components/product/ProductCard';
import { ProductFilters } from '../components/product/ProductFilters';
import { useDebounce } from '../hooks/useDebounce';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { productService } from '../services/productService';
import { toPersianDigits } from '../utils/formatters';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';
  const ordering = searchParams.get('ordering') || '-created_at';
  const page = Number(searchParams.get('page') || 1);
  const debouncedSearch = useDebounce(search, 300);

  const { data: categories } = useFetchWithFallback(
    () => productService.getCategories(),
    [],
    { initialData: [] }
  );

  const { data: productData, loading, error } = useFetchWithFallback(
    () =>
      productService.getProducts({
        category,
        search: debouncedSearch,
        ordering,
        page,
        pageSize: 6,
      }),
    [category, debouncedSearch, ordering, page],
    { initialData: { count: 0, items: [] } }
  );

  const products = useMemo(() => productData?.items || [], [productData]);
  const totalCount = productData?.count || 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / 6));

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  return (
    <div>
      <PageHeader
        title="کلکسیون کفش‌ها"
        subtitle={
          search
            ? `نتایج جستجو برای «${search}»`
            : 'انتخاب مدل، بررسی سایزهای موجود و سفارش مستقیم از فروشگاه گام'
        }
        breadcrumbs={[{ label: 'محصولات' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ProductFilters
          categories={categories || []}
          activeCategory={category}
          onCategoryChange={(slug) => updateParam('category', slug)}
          searchValue={search}
          onSearchChange={(val) => updateParam('search', val)}
          ordering={ordering}
          onOrderingChange={(val) => updateParam('ordering', val)}
        />

        <div className="mt-8">
          {loading ? (
            <ProductGridSkeleton count={6} />
          ) : error ? (
            <div className="border border-red-200 bg-red-50 p-6 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-200">
              {error}
            </div>
          ) : products.length === 0 ? (
            <div className="border border-line bg-surface p-12 text-center">
              <p className="text-sm text-ink-muted">
                کفشی مطابق فیلتر انتخاب‌شده یافت نشد.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams(new URLSearchParams())}
                className="mt-4 min-h-[40px] border border-line-strong px-4 py-2 text-xs font-medium text-ink hover:bg-btn hover:text-btn-fg"
              >
                پاک کردن فیلترها
              </button>
            </div>
          ) : (
            <>
              <p className="mb-5 text-xs text-ink-muted tabular-nums">
                نمایش {toPersianDigits(products.length)} از {toPersianDigits(totalCount)} مدل
              </p>

              <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {products.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard product={product} />
                  </StaggerItem>
                ))}
              </StaggerGrid>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const p = idx + 1;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => updateParam('page', String(p))}
                        className={`min-h-[40px] min-w-[40px] border text-xs font-medium tabular-nums transition-colors ${
                          page === p
                            ? 'border-btn bg-btn text-btn-fg'
                            : 'border-line-strong bg-surface text-ink-secondary hover:border-ink'
                        }`}
                      >
                        {toPersianDigits(p)}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
