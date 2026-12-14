import { Search } from 'lucide-react';

const SORT_OPTIONS = [
  { value: '-created_at', label: 'جدیدترین‌ها' },
  { value: '-sales_count', label: 'پرفروش‌ترین‌ها' },
  { value: 'price', label: 'ارزان‌ترین' },
  { value: '-price', label: 'گران‌ترین' },
];

export function ProductFilters({
  categories = [],
  activeCategory = 'all',
  onCategoryChange,
  searchValue = '',
  onSearchChange,
  ordering = '-created_at',
  onOrderingChange,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="دسته‌بندی کفش‌ها">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-btn text-btn-fg'
                : 'border border-line-strong bg-surface text-ink-secondary hover:border-ink'
            }`}
          >
            همه مدل‌ها
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.slug}
              onClick={() => onCategoryChange(cat.slug)}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat.slug
                  ? 'bg-btn text-btn-fg'
                  : 'border border-line-strong bg-surface text-ink-secondary hover:border-ink'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-56">
            <Search
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="جستجوی مدل یا متریال..."
              aria-label="جستجو در محصولات"
              className="min-h-[40px] w-full border border-line-strong bg-input pr-9 pl-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <label htmlFor="product-ordering" className="sr-only">
            مرتب‌سازی بر اساس
          </label>
          <select
            id="product-ordering"
            value={ordering}
            onChange={(e) => onOrderingChange(e.target.value)}
            className="min-h-[40px] border border-line-strong bg-input px-3 text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default ProductFilters;
