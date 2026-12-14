import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-medium tabular-nums text-ink-muted">۴۰۴</p>
      <h1 className="mt-2 text-2xl font-bold text-ink">صفحه مورد نظر یافت نشد</h1>
      <p className="mt-3 text-sm text-ink-muted">
        نشانی واردشده تغییر کرده یا در فروشگاه وجود ندارد.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-[44px] items-center bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
