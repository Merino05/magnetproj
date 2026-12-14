import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, ShieldCheck, Truck } from 'lucide-react';
import { PageLoadingSkeleton } from '../components/common/LoadingSkeleton';
import { SmartImage } from '../components/common/SmartImage';
import { ProductCard } from '../components/product/ProductCard';
import { SizeSelector } from '../components/product/SizeSelector';
import { useCart } from '../context/CartContext';
import { staticUiLabels } from '../data/siteConfig';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { productService } from '../services/productService';
import { formatPrice, toPersianDigits } from '../utils/formatters';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const prefersReduced = useReducedMotion();

  const { data: product, loading } = useFetchWithFallback(
    () => productService.getProductBySlug(slug),
    [slug]
  );

  const { data: relatedData } = useFetchWithFallback(
    () => productService.getProducts({ pageSize: 3 }),
    [slug],
    { initialData: { items: [] } }
  );

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeError, setSizeError] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSizeError('');
    setAddedFeedback(false);
    if (product?.sizes?.length) {
      const firstInStock = product.sizes.find((s) => s.stock > 0);
      setSelectedSize(firstInStock?.size || '');
    } else {
      setSelectedSize('');
    }
  }, [product]);

  if (loading) {
    return <PageLoadingSkeleton />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-ink">کفش مورد نظر یافت نشد</h1>
        <Link
          to="/products"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-btn px-5 py-2.5 text-sm font-medium text-btn-fg"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>بازگشت به فهرست کفش‌ها</span>
        </Link>
      </div>
    );
  }

  const gallery = product.images?.length
    ? product.images
    : [{ url: product.imageUrl, alt: product.title }];

  const activeImage = gallery[selectedImageIdx] || gallery[0];
  const relatedProducts = (relatedData?.items || []).filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError(staticUiLabels.selectSizePrompt);
      return;
    }
    setSizeError('');
    addItem(product, 1, selectedSize || '۴۱');
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav aria-label="مسیر صفحه" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <Link to="/" className="hover:text-ink">خانه</Link>
        <span aria-hidden="true">/</span>
        <Link to="/products" className="hover:text-ink">محصولات</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/products?category=${product.category?.slug}`} className="hover:text-ink">
          {product.category?.name}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-3 lg:col-span-7"
        >
          <div className="aspect-[4/3] overflow-hidden border border-line bg-surface">
            <SmartImage
              src={activeImage?.url}
              alt={activeImage?.alt || product.title}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`aspect-[4/3] w-24 overflow-hidden border transition-colors ${
                    selectedImageIdx === idx
                      ? 'border-ink'
                      : 'border-line opacity-70 hover:opacity-100'
                  }`}
                >
                  <SmartImage src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="flex flex-col justify-between border border-line bg-surface p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>{product.category?.name}</span>
              {product.sku && (
                <span className="font-mono" dir="ltr">
                  {product.sku}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
              {product.title}
            </h1>
            {product.subtitle && (
              <p className="mt-2 text-sm text-ink-muted">{product.subtitle}</p>
            )}

            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-b border-line pb-5">
              <span className="text-2xl font-extrabold tabular-nums text-ink">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span className="text-sm tabular-nums text-ink-muted line-through">
                    {formatPrice(product.compareAtPrice, product.currency)}
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-accent">
                    {toPersianDigits(product.discountPercent)}٪ تخفیف
                  </span>
                </>
              )}
            </div>

            <div className="mt-5">
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSelect={(size) => {
                  setSelectedSize(size);
                  setSizeError('');
                }}
              />
              {sizeError && (
                <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-300">
                  {sizeError}
                </p>
              )}
            </div>

            <p className="mt-6 text-sm leading-7 text-ink-secondary">
              {product.description}
            </p>

            <dl className="mt-6 divide-y divide-line border-y border-line text-xs">
              {product.colorName && (
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">رنگ</dt>
                  <dd className="flex items-center gap-2 font-medium text-ink">
                    <span
                      className="inline-block h-3 w-3 border border-line-strong"
                      style={{ backgroundColor: product.colorHex }}
                      aria-hidden="true"
                    />
                    <span>{product.colorName}</span>
                  </dd>
                </div>
              )}
              {product.material && (
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">جنس رویه</dt>
                  <dd className="font-medium text-ink">{product.material}</dd>
                </div>
              )}
              {product.soleType && (
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">نوع زیره</dt>
                  <dd className="font-medium text-ink">{product.soleType}</dd>
                </div>
              )}
              {product.fitNote && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-ink-muted">قالب کفش</dt>
                  <dd className="text-left font-medium text-ink">{product.fitNote}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="mt-8 space-y-3">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-btn px-6 py-3 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>به سبد خرید اضافه شد</span>
                </>
              ) : (
                <span>
                  {product.inStock ? staticUiLabels.addToCart : staticUiLabels.outOfStock}
                </span>
              )}
            </button>

            <div className="flex items-center justify-between pt-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                ارسال سریع به سراسر کشور
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                ۷ روز ضمانت تعویض سایز
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="text-xl font-bold text-ink">مدل‌های پیشنهادی دیگر</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
