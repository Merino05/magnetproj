import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Package, User } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { staticUiLabels } from '../data/siteConfig';
import { useAuth } from '../hooks/useAuth';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { orderService } from '../services/orderService';
import { formatJalaliDate, formatPrice, toPersianDigits } from '../utils/formatters';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');

  const { data: ordersData, loading: ordersLoading } = useFetchWithFallback(
    () => orderService.getMyOrders(),
    [],
    { initialData: { items: [] } }
  );

  const orders = ordersData?.items || [];

  return (
    <div>
      <PageHeader
        title={`خوش آمدید، ${user?.firstName || 'کاربر گرامی'}`}
        subtitle="مدیریت مشخصات حساب کاربری و پیگیری وضعیت سفارش‌های ثبت‌شده"
        breadcrumbs={[{ label: 'حساب کاربری' }]}
        actions={
          <button
            type="button"
            onClick={logout}
            className="inline-flex min-h-[42px] items-center gap-2 border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>{staticUiLabels.logoutLabel}</span>
          </button>
        }
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex gap-2 border-b border-line" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            onClick={() => setActiveTab('orders')}
            className={`inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 text-sm font-medium transition-colors ${
              activeTab === 'orders'
                ? 'border-ink text-ink'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            <Package className="h-4 w-4" aria-hidden="true" />
            <span>سفارش‌های من ({toPersianDigits(orders.length)})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            onClick={() => setActiveTab('profile')}
            className={`inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 text-sm font-medium transition-colors ${
              activeTab === 'profile'
                ? 'border-ink text-ink'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            <User className="h-4 w-4" aria-hidden="true" />
            <span>مشخصات فردی</span>
          </button>
        </div>

        <div className="mt-8">
          {activeTab === 'orders' ? (
            ordersLoading ? (
              <div className="border border-line bg-surface p-8 text-sm text-ink-muted">
                در حال بارگذاری سفارش‌ها...
              </div>
            ) : orders.length === 0 ? (
              <div className="border border-line bg-surface p-10 text-center text-sm text-ink-muted">
                هنوز سفارشی ثبت نکرده‌اید.
                <div className="mt-4">
                  <Link
                    to="/products"
                    className="inline-flex min-h-[44px] items-center bg-btn px-5 py-2 text-xs font-medium text-btn-fg"
                  >
                    مشاهده کفش‌ها
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-line bg-surface p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono font-bold text-ink" dir="ltr">
                          {order.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-ink-muted">
                          {formatJalaliDate(order.createdAt)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-accent">
                          {order.statusLabel}
                        </span>
                      </div>

                      <span className="text-sm font-bold tabular-nums text-ink">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-secondary">
                      <div className="space-y-1">
                        {(order.items || []).map((item, idx) => (
                          <p key={idx}>
                            {item.title} — سایز {item.size} ({toPersianDigits(item.quantity)} جفت)
                          </p>
                        ))}
                      </div>

                      <div className="text-left">
                        <p>{order.deliveryMethodTitle}</p>
                        {order.trackingCode && (
                          <p className="mt-1 font-mono text-ink-muted" dir="ltr">
                            کد پیگیری: {order.trackingCode}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="border border-line bg-surface p-6 sm:p-8">
              <dl className="divide-y divide-line text-sm">
                <div className="flex justify-between py-3.5">
                  <dt className="text-ink-muted">نام و نام خانوادگی</dt>
                  <dd className="font-medium text-ink">
                    {user?.firstName} {user?.lastName}
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-ink-muted">نام کاربری</dt>
                  <dd className="font-medium text-ink">{user?.username || '—'}</dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-ink-muted">ایمیل</dt>
                  <dd className="font-medium text-ink">{user?.email || '—'}</dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-ink-muted">شماره موبایل</dt>
                  <dd className="font-medium tabular-nums text-ink" dir="ltr">
                    {user?.phone || '—'}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
