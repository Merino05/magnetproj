import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { AnimatedSection, StaggerGrid, StaggerItem } from '../components/common/AnimatedSection';
import { ProductGridSkeleton, SkeletonBox } from '../components/common/LoadingSkeleton';
import { SmartImage } from '../components/common/SmartImage';
import { ProductCard } from '../components/product/ProductCard';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { productService } from '../services/productService';
import { siteService } from '../services/siteService';
import { getSafeUrl } from '../utils/sanitize';

export default function HomePage() {
  const { settings } = useSiteSettings();
  const prefersReduced = useReducedMotion();

  const { data: banners, loading: bannersLoading } = useFetchWithFallback(
    () => siteService.getBanners('hero'),
    [],
    { initialData: [] }
  );

  const { data: featuredData, loading: productsLoading } = useFetchWithFallback(
    () => productService.getProducts({ featured: true, pageSize: 3 }),
    [],
    { initialData: { items: [] } }
  );

  const { data: categories } = useFetchWithFallback(
    () => productService.getCategories(),
    [],
    { initialData: [] }
  );

  const heroBanner = banners?.[0];
  const featuredProducts = featuredData?.items || [];

  return (
    <div>
      {/* بخش ۱: هیرو معماری فروشگاه */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {bannersLoading && !heroBanner ? (
          <SkeletonBox className="aspect-video w-full" />
        ) : heroBanner ? (
          <div className="rounded-xl grid grid-cols-1 items-stretch overflow-hidden border border-line bg-surface lg:grid-cols-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:p-12"
            >
              <div>
                {heroBanner.kicker && (
                  <p className="text-xs font-semibold text-accent">
                    {heroBanner.kicker}
                  </p>
                )}
                <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                  {heroBanner.title}
                </h1>
                {heroBanner.subtitle && (
                  <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-base">
                    {heroBanner.subtitle}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={getSafeUrl(heroBanner.ctaUrl, '/products')}
                  className="inline-flex min-h-11 items-center rounded-xl gap-2 bg-btn px-6 py-3 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover whitespace-nowrap"
                >
                  <span>{heroBanner.ctaLabel}</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/offers"
                  className="inline-flex min-h-11 items-center border rounded-xl border-line-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink whitespace-nowrap"
                >
                  تخفیف‌ها و پرفروش‌ها
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-16/10 w-full overflow-hidden bg-surface-muted lg:col-span-7 lg:aspect-auto"
            >
              <SmartImage
                src={heroBanner.imageUrl}
                alt={heroBanner.title}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        ) : null}

        <div className="rounded-xl mt-6 grid grid-cols-1 gap-4 border border-line bg-surface p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Truck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-ink">ارسال سریع و رایگان</p>
              <p className="mt-0.5 text-xs text-ink-muted">سفارش‌های بالای ۴,۵۰۰,۰۰۰ تومان</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Ruler className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-ink">تعویض سایز ۷ روزه</p>
              <p className="mt-0.5 text-xs text-ink-muted">تضمین تناسب کامل با فرم پای شما</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-ink">ضمانت اصالت چرم</p>
              <p className="mt-0.5 text-xs text-ink-muted">دباغی طبیعی و دوخت استاندارد کارگاهی</p>
            </div>
          </div>
        </div>
      </section>

      {/* بخش ۲: کلکسیون برگزیده */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <AnimatedSection>
          <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">منتخب کلکسیون گام</h2>
              <p className="mt-1 text-sm text-ink-muted">
                {settings.siteTagline}
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent whitespace-nowrap shrink-0"
            >
              <span>مشاهده همه کفش‌ها</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </AnimatedSection>

        <div className="mt-8">
          {productsLoading ? (
            <ProductGridSkeleton count={3} />
          ) : (
            <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featuredProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>

        {categories?.length > 0 && (
          <AnimatedSection delay={0.1} className="mt-12">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.slug}`}
                  className="group border border-line bg-surface p-4 transition-colors hover:border-ink"
                >
                  <p className="text-sm font-bold text-ink group-hover:text-accent">
                    {cat.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-muted">
                    {cat.description}
                  </p>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        )}
      </section>

      {/* بخش ۳: روایت کارگاه و راهنمای انتخاب سایز */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid grid-cols-1 items-stretch overflow-hidden border border-line bg-stone-900 text-stone-100 dark:bg-surface lg:grid-cols-12">
            <div className="aspect-16/10 w-full overflow-hidden lg:col-span-6 lg:aspect-auto">
              <SmartImage
                src="/src/assets/images/blog_shoe_craftsmanship_1797235971014.jpg"
                alt="کارگاه تولید کفش چرم دست‌دوز گام"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <p className="text-xs font-medium text-amber-400">
                  مهندسی قالب و مراقبت از چرم
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  انتخاب سایز دقیق و شناخت اصالت متریال پیش از خرید
                </h2>
                <p className="mt-4 text-sm leading-7 text-stone-300">
                  با ابزار تبدیل طول پا به سایز استاندارد اروپا در صفحه راهنما، مدل مناسب فرم پای خود را پیدا کنید و نکات مراقبت از چرم و جیر را در مجله گام بخوانید.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/guide"
                  className="inline-flex min-h-11 items-center bg-amber-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-amber-600 whitespace-nowrap"
                >
                  محاسبه سایز کفش
                </Link>
                <Link
                  to="/blogs"
                  className="inline-flex min-h-11 items-center border border-stone-600 px-5 py-2.5 text-sm font-medium text-stone-100 transition-colors hover:border-stone-300 whitespace-nowrap"
                >
                  مطالعه مجله گام
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
