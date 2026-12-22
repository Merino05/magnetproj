import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Moon, Search, ShoppingBag, Sun, User, X } from 'lucide-react';
import { STORAGE_KEYS } from '../../config/constants';
import { useCart } from '../../context/CartContext';
import { useSiteSettings } from '../../context/SiteSettingsContext';
import { useTheme } from '../../context/ThemeContext';
import { staticUiLabels } from '../../data/siteConfig';
import { useAuth } from '../../hooks/useAuth';
import { toPersianDigits } from '../../utils/formatters';
import { getSafeUrl } from '../../utils/sanitize';
import { sanitizeSearchQuery } from '../../utils/validators';
import { SmartImage } from '../common/SmartImage';

/**
 * هدر داینامیک فروشگاه کفش گام با پشتیبانی از تم لایت/دارک
 */
export function Header() {
  const { settings } = useSiteSettings();
  const { itemCount, openDrawer } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [announcementDismissed, setAnnouncementDismissed] = useState(() => {
    try {
      return (
        sessionStorage.getItem(STORAGE_KEYS.DISMISSED_ANNOUNCEMENT) === 'true'
      );
    } catch {
      return false;
    }
  });

  const showAnnouncement =
    Boolean(settings.announcement?.isActive && settings.announcement?.text) &&
    !announcementDismissed;

  const handleDismissAnnouncement = () => {
    setAnnouncementDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEYS.DISMISSED_ANNOUNCEMENT, 'true');
    } catch {
      // ignore storage errors
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const cleaned = sanitizeSearchQuery(searchQuery);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (cleaned) {
      navigate(`/products?search=${encodeURIComponent(cleaned)}`);
    } else {
      navigate('/products');
    }
  };

  const isNavItemActive = (url) => {
    if (url === '/') return location.pathname === '/';
    const [itemPath, itemQuery] = url.split('?');
    if (itemQuery) {
      return `${location.pathname}${location.search}` === url;
    }
    return location.pathname.startsWith(itemPath) && !location.search;
  };

  const visibleMenuLinks = settings.headerMenu.slice(0, 5);

  return (
    <div className="sticky top-0 z-40">
      {showAnnouncement && (
        <div className="bg-stone-900 text-stone-100 dark:border-b dark:border-line dark:bg-surface">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center justify-center gap-3 truncate">
              <span className="truncate">{settings.announcement.text}</span>
              {settings.announcement.linkLabel && (
                <Link
                  to={getSafeUrl(settings.announcement.linkUrl, '/offers')}
                  className="shrink-0 font-medium text-amber-300 underline underline-offset-4 transition-colors hover:text-amber-200 dark:text-accent"
                >
                  {settings.announcement.linkLabel}
                </Link>
              )}
            </div>
            <button
              type="button"
              onClick={handleDismissAnnouncement}
              aria-label={staticUiLabels.closeLabel}
              className="flex h-7 w-7 shrink-0 items-center justify-center text-stone-400 transition-colors hover:text-stone-100 focus-visible:outline-2 focus-visible:outline-stone-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <header className="border-b border-line bg-header backdrop-blur-md transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-2 focus:z-50 focus:bg-btn focus:px-4 focus:py-2 focus:text-sm focus:text-btn-fg"
        >
          {staticUiLabels.skipToContent}
        </a>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          <div className=" flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen
                  ? staticUiLabels.menuCloseLabel
                  : staticUiLabels.menuOpenLabel
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-ink md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/"
              className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {settings.logoUrl && (
                <SmartImage
                  src={settings.logoUrl}
                  alt={settings.siteName}
                  className="h-7 w-7 object-contain"
                />
              )}
              <span>{settings.siteName || staticUiLabels.brandFallback}</span>
            </Link>
          </div>

          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-7 md:flex"
          >
            {visibleMenuLinks.map((item) => {
              const safeUrl = getSafeUrl(item.url, '/');
              const active = isNavItemActive(safeUrl);

              if (item.isExternal) {
                return (
                  <a
                    key={item.id}
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap shrink-0 py-1 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <NavLink
                  key={item.id}
                  to={safeUrl}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors ${
                    active
                      ? 'border-accent text-ink'
                      : 'border-transparent text-ink-muted hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
              aria-pressed={isDark}
              title={isDark ? 'حالت روشن' : 'حالت تاریک'}
              className="rounded-xl inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-label={staticUiLabels.searchLabel}
              className="rounded-xl inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <Link
              to={isAuthenticated ? '/account' : '/login'}
              aria-label={
                isAuthenticated
                  ? staticUiLabels.accountLabel
                  : staticUiLabels.loginLabel
              }
              className="hidden min-h-[44px] items-center gap-1.5 px-2.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-ink sm:inline-flex"
            >
              <User className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>
                {isAuthenticated
                  ? user?.firstName || staticUiLabels.accountLabel
                  : staticUiLabels.loginLabel}
              </span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`${staticUiLabels.openCartLabel} (${toPersianDigits(itemCount)})`}
              className="rounded-xl inline-flex min-h-[44px] items-center gap-2 bg-btn px-3.5 py-2 text-xs font-medium text-btn-fg transition-colors hover:bg-btn-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{staticUiLabels.cartTitle}</span>
              <span className="tabular-nums font-semibold">
                {toPersianDigits(itemCount)}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="border-t border-line bg-surface"
            >
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label={staticUiLabels.searchLabel}
                className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8"
              >
                <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={staticUiLabels.searchPlaceholder}
                  autoFocus
                  className="w-full bg-transparent py-1.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl min-h-[40px] shrink-0 bg-btn px-4 py-1.5 text-xs font-medium text-btn-fg transition-colors hover:bg-btn-hover whitespace-nowrap"
                >
                  جستجو
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label={staticUiLabels.closeLabel}
                  className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="منوی موبایل"
              initial={prefersReduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border-t border-line bg-surface px-4 py-4 md:hidden"
            >
              <ul className="flex flex-col divide-y divide-line">
                {settings.headerMenu.map((item) => {
                  const safeUrl = getSafeUrl(item.url, '/');
                  return (
                    <li key={item.id}>
                      <Link
                        to={safeUrl}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-ink"
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center py-2.5 text-sm font-medium text-ink"
                  >
                    درباره ما
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center py-2.5 text-sm font-medium text-ink"
                  >
                    تماس با ما
                  </Link>
                </li>
                <li>
                  <Link
                    to={isAuthenticated ? '/account' : '/login'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center gap-2 py-2.5 text-sm font-medium text-ink"
                  >
                    <User className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    <span>
                      {isAuthenticated
                        ? user?.firstName || staticUiLabels.accountLabel
                        : staticUiLabels.loginLabel}
                    </span>
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}

export default Header;
