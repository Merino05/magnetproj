import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Home, LayoutGrid, ShoppingBag, Tag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../hooks/useAuth';
import { toPersianDigits } from '../../utils/formatters';

/**
 * نوار ناوبری پایین صفحه ویژه نمای موبایل (md:hidden)
 * دسترسی سریع یک‌دستی به بخش‌های اصلی فروشگاه کفش گام
 */
export function MobileBottomNav() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const { itemCount, isDrawerOpen, openDrawer, closeDrawer } = useCart();
  const { isAuthenticated } = useAuth();

  const pathname = location.pathname;
  const isHomeActive = pathname === '/';
  const isProductsActive = pathname.startsWith('/products');
  const isOffersActive = pathname.startsWith('/offers');
  const isCartActive =
    isDrawerOpen ||
    pathname.startsWith('/cart') ||
    pathname.startsWith('/delivery');
  const isAccountActive =
    pathname.startsWith('/account') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/signup');

  const navItems = [
    {
      id: 'home',
      label: 'خانه',
      to: '/',
      icon: Home,
      active: isHomeActive && !isDrawerOpen,
    },
    {
      id: 'products',
      label: 'کفش‌ها',
      to: '/products',
      icon: LayoutGrid,
      active: isProductsActive && !isDrawerOpen,
    },
    {
      id: 'offers',
      label: 'تخفیف‌ها',
      to: '/offers',
      icon: Tag,
      active: isOffersActive && !isDrawerOpen,
    },
    {
      id: 'cart',
      label: 'سبد خرید',
      icon: ShoppingBag,
      isButton: true,
      badgeCount: itemCount,
      active: isCartActive,
      onClick: () => (isDrawerOpen ? closeDrawer() : openDrawer()),
    },
    {
      id: 'account',
      label: isAuthenticated ? 'حساب من' : 'ورود',
      to: isAuthenticated ? '/account' : '/login',
      icon: User,
      active: isAccountActive && !isDrawerOpen,
    },
  ];

  return (
    <nav
      aria-label="منوی سریع موبایل"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-header pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-colors duration-200 md:hidden"
    >
      <ul className="grid h-[60px] grid-cols-5 items-stretch">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const colorClass = item.active
            ? 'text-accent font-semibold'
            : 'text-ink-muted hover:text-ink';

          const innerContent = (
            <>
              {item.active && (
                <motion.span
                  layoutId={prefersReduced ? undefined : 'mobile-bottom-active-line'}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-7 bg-accent"
                />
              )}

              <span className="relative flex h-6 w-6 items-center justify-center">
                <IconComponent
                  className="h-[20px] w-[20px]"
                  strokeWidth={item.active ? 2.2 : 1.75}
                  aria-hidden="true"
                />
                {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                  <span className="absolute -left-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold leading-none text-white tabular-nums dark:text-stone-950">
                    {toPersianDigits(item.badgeCount)}
                  </span>
                )}
              </span>

              <span className="mt-1 whitespace-nowrap text-[11px] leading-none">
                {item.label}
              </span>
            </>
          );

          return (
            <li key={item.id} className="flex">
              {item.isButton ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  aria-label={
                    item.badgeCount > 0
                      ? `${item.label} (${toPersianDigits(item.badgeCount)})`
                      : item.label
                  }
                  aria-expanded={isDrawerOpen}
                  className={`relative flex min-h-[44px] w-full flex-col items-center justify-center px-1 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${colorClass}`}
                >
                  {innerContent}
                </button>
              ) : (
                <Link
                  to={item.to}
                  aria-current={item.active ? 'page' : undefined}
                  onClick={() => {
                    if (isDrawerOpen) closeDrawer();
                  }}
                  className={`relative flex min-h-[44px] w-full flex-col items-center justify-center px-1 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${colorClass}`}
                >
                  {innerContent}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default MobileBottomNav;