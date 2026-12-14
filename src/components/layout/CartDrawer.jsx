import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ShoppingBag, X } from 'lucide-react';
import { COMMON_MESSAGES } from '../../config/constants';
import { useCart } from '../../context/CartContext';
import { staticUiLabels } from '../../data/siteConfig';
import { formatPrice } from '../../utils/formatters';
import { CartItemRow } from '../cart/CartItemRow';
import { FreeShippingBar } from '../cart/FreeShippingBar';

export function CartDrawer() {
  const {
    items,
    netSubtotal,
    shippingCost,
    total,
    qualifiesForFreeShipping,
    remainingForFreeShipping,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={staticUiLabels.cartTitle}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          <motion.aside
            initial={prefersReduced ? false : { x: '-100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: '-100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-r border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-ink" aria-hidden="true" />
                <h2 className="text-base font-bold text-ink">
                  {staticUiLabels.cartTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={staticUiLabels.closeLabel}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center text-ink-muted transition-colors hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="px-6 pt-4">
                <FreeShippingBar
                  netSubtotal={netSubtotal}
                  qualifiesForFreeShipping={qualifiesForFreeShipping}
                  remainingForFreeShipping={remainingForFreeShipping}
                />
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-3">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag
                    className="h-10 w-10 stroke-[1.25] text-ink-muted"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-sm text-ink-muted">
                    {COMMON_MESSAGES.EMPTY_CART}
                  </p>
                  <Link
                    to="/products"
                    onClick={closeDrawer}
                    className="mt-5 inline-flex min-h-[44px] items-center bg-btn px-5 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover"
                  >
                    مشاهده کلکسیون کفش‌ها
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <CartItemRow
                      key={item.cartKey || item.id}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                      onNavigate={closeDrawer}
                    />
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line bg-surface-muted px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-ink-muted">
                    <span>جمع کالاها</span>
                    <span className="tabular-nums">{formatPrice(netSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>هزینه ارسال</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? 'رایگان' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-line pt-2 text-base font-bold text-ink">
                    <span>مبلغ قابل پرداخت</span>
                    <span className="tabular-nums">{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="flex min-h-[44px] items-center justify-center border border-line-strong bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-surface-elevated whitespace-nowrap"
                  >
                    {staticUiLabels.viewCartAction}
                  </Link>
                  <Link
                    to="/delivery"
                    onClick={closeDrawer}
                    className="flex min-h-[44px] items-center justify-center bg-btn px-4 py-2.5 text-xs font-medium text-btn-fg transition-colors hover:bg-btn-hover whitespace-nowrap"
                  >
                    {staticUiLabels.checkoutAction}
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
