export function SkeletonBox({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-surface-muted ${className}`}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      <SkeletonBox className="aspect-[4/3] w-full" />
      <SkeletonBox className="h-3 w-20" />
      <SkeletonBox className="h-5 w-3/4" />
      <SkeletonBox className="h-4 w-28" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 3 }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="در حال بارگذاری محصولات"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
      <span className="sr-only">در حال بارگذاری...</span>
    </div>
  );
}

export function PageLoadingSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      role="status"
      aria-label="در حال بارگذاری صفحه"
    >
      <SkeletonBox className="h-8 w-56" />
      <SkeletonBox className="mt-4 h-4 w-96 max-w-full" />
      <div className="mt-10">
        <ProductGridSkeleton count={3} />
      </div>
      <span className="sr-only">در حال بارگذاری محتوای صفحه...</span>
    </div>
  );
}
