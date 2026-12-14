import { useState } from 'react';
import { StaggerGrid, StaggerItem } from '../components/common/AnimatedSection';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { PageHeader } from '../components/common/PageHeader';
import { ProductCard } from '../components/product/ProductCard';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { productService } from '../services/productService';
import { toPersianDigits } from '../utils/formatters';

const TABS = [
  { id: 'all', label: 'همه پیشنهادها' },
  { id: 'discounts', label: 'تخفیف‌های فصل' },
  { id: 'bestsellers', label: 'پرفروش‌ترین‌ها' },
];

export default function DiscountsBestSellsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const { data, loading } = useFetchWithFallback(
    () => {
      if (activeTab === 'discounts') {
        return productService.getProducts({ onSale: true, pageSize: 12 });
      }
      if (activeTab === 'bestsellers') {
        return productService.getProducts({
          bestseller: true,
          ordering: '-sales_count',
          pageSize: 12,
        });
      }
      return productService.getProducts({ ordering: '-sales_count', pageSize: 12 });
    },
    [activeTab],
    { initialData: { items: [] } }
  );

  const items = (data?.items || []).filter((item) =>
    activeTab === 'all' ? item.discountPercent > 0 || item.isBestseller : true
  );

  return (
    <div>
      <PageHeader
        title="تخفیف‌ها و پرفروش‌ترین‌ها"
        subtitle="گزیده مدل‌های پرتقاضای فصل و پیشنهادهای دارای تخفیف ویژه در استودیو گام"
        breadcrumbs={[{ label: 'تخفیف و پرفروش' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex border border-line-strong bg-surface p-1"
            role="tablist"
            aria-label="بخش‌های پیشنهاد ویژه"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-btn text-btn-fg'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-ink-muted tabular-nums">
            {toPersianDigits(items.length)} مدل فعال
          </span>
        </div>

        <div className="mt-8">
          {loading ? (
            <ProductGridSkeleton count={6} />
          ) : items.length === 0 ? (
            <div className="border border-line bg-surface p-10 text-center text-sm text-ink-muted">
              در حال حاضر موردی در این بخش ثبت نشده است.
            </div>
          ) : (
            <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {items.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </div>
    </div>
  );
}
