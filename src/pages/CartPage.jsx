import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { CartItemRow } from '../components/cart/CartItemRow';
import { FreeShippingBar } from '../components/cart/FreeShippingBar';
import { PageHeader } from '../components/common/PageHeader';
import { COMMON_MESSAGES } from '../config/constants';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';

export default function CartPage() {
  const {
    items,
    subtotal,
    promoCode,
    promoDiscount,
    netSubtotal,
    shippingCost,
    total,
    qualifiesForFreeShipping,
    remainingForFreeShipping,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState({ type: '', text: '' });

  const handleApplyPromo = (event) => {
    event.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback({
      type: res.ok ? 'success' : 'error',
      text: res.message,
    });
    if (res.ok) setPromoInput('');
  };

  return (
    <div>
      <PageHeader
        title="سبد خرید شما"
        subtitle="بررسی سایز، تعداد و اعمال کد تخفیف پیش از انتخاب روش ارسال"
        breadcrumbs={[{ label: 'سبد خرید' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="border border-line bg-surface p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 stroke-[1.25] text-ink-muted" aria-hidden="true" />
            <p className="mt-4 text-sm text-ink-muted">{COMMON_MESSAGES.EMPTY_CART}</p>
            <Link
              to="/products"
              className="mt-6 inline-flex min-h-[44px] items-center bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg hover:bg-btn-hover"
            >
              مشاهده کلکسیون کفش‌ها
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <FreeShippingBar
                netSubtotal={netSubtotal}
                qualifiesForFreeShipping={qualifiesForFreeShipping}
                remainingForFreeShipping={remainingForFreeShipping}
              />

              <div className="border border-line bg-surface px-6 py-2">
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <CartItemRow
                      key={item.cartKey || item.id}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  to="/products"
                  className="text-xs font-medium text-ink-secondary hover:text-ink hover:underline"
                >
                  افزودن کفش بیشتر
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-red-700 hover:underline dark:text-red-400"
                >
                  پاک کردن سبد خرید
                </button>
              </div>
            </div>

            <aside className="border border-line bg-surface p-6 lg:col-span-4 lg:self-start">
              <h2 className="text-base font-bold text-ink">خلاصه سفارش</h2>

              <form onSubmit={handleApplyPromo} className="mt-5">
                <label htmlFor="promo-code" className="block text-xs font-medium text-ink-secondary">
                  کد تخفیف (نمونه: GAAM10)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    dir="ltr"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="GAAM10"
                    className="min-h-[40px] w-full border border-line-strong bg-input px-3 text-xs uppercase text-ink focus:border-ink focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] shrink-0 border border-line-strong px-4 text-xs font-medium text-ink transition-colors hover:bg-btn hover:text-btn-fg"
                  >
                    اعمال
                  </button>
                </div>
                {promoFeedback.text && (
                  <p
                    role="status"
                    className={`mt-2 text-xs ${
                      promoFeedback.type === 'error'
                        ? 'text-red-700 dark:text-red-300'
                        : 'text-emerald-800 dark:text-emerald-300'
                    }`}
                  >
                    {promoFeedback.text}
                  </p>
                )}
                {promoCode && (
                  <div className="mt-2 flex items-center justify-between bg-surface-muted px-3 py-2 text-xs text-ink">
                    <span>{promoCode.label}</span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="text-red-700 hover:underline dark:text-red-400"
                    >
                      حذف
                    </button>
                  </div>
                )}
              </form>

              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between text-ink-muted">
                  <dt>مجموع قیمت کالاها</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-800 dark:text-emerald-300">
                    <dt>تخفیف اعمال‌شده</dt>
                    <dd className="tabular-nums">- {formatPrice(promoDiscount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-ink-muted">
                  <dt>هزینه ارسال پایه</dt>
                  <dd className="tabular-nums">
                    {shippingCost === 0 ? 'رایگان' : formatPrice(shippingCost)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-base font-bold text-ink">
                  <dt>مبلغ نهایی</dt>
                  <dd className="tabular-nums">{formatPrice(total)}</dd>
                </div>
              </dl>

              <Link
                to="/delivery"
                className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 bg-btn px-5 py-3 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover"
              >
                <span>ادامه و انتخاب روش ارسال</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
