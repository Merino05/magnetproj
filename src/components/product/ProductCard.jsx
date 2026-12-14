import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { useCart } from '../../context/CartContext';
import { staticUiLabels } from '../../data/siteConfig';
import { formatPrice, toPersianDigits } from '../../utils/formatters';
import { SmartImage } from '../common/SmartImage';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const prefersReduced = useReducedMotion();

  const availableSizes = (product.sizes || []).filter((s) => s.stock > 0);
  const firstAvailableSize = availableSizes[0]?.size || '۴۱';

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col border border-line bg-surface transition-shadow duration-200 hover:shadow-md dark:hover:shadow-black/30"
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-muted"
      >
        <SmartImage
          src={product.imageUrl}
          alt={product.title}
          fallbackTitle={product.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
            <div className="flex items-center gap-1.5 truncate">
              <span>{product.category?.name}</span>
              {product.badgeText && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-accent">{product.badgeText}</span>
                </>
              )}
            </div>
            {product.discountPercent > 0 && (
              <span className="shrink-0 font-medium tabular-nums text-accent">
                {toPersianDigits(product.discountPercent)}٪ تخفیف
              </span>
            )}
          </div>

          <h3 className="mt-2 text-base font-semibold leading-snug text-ink">
            <Link to={`/products/${product.slug}`} className="hover:underline underline-offset-4">
              {product.title}
            </Link>
          </h3>

          {product.colorName && (
            <div className="mt-2 flex items-center gap-2 text-xs text-ink-muted">
              <span
                className="inline-block h-3 w-3 border border-line-strong"
                style={{ backgroundColor: product.colorHex || '#1c1917' }}
                aria-hidden="true"
              />
              <span>{product.colorName}</span>
              {availableSizes.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    سایز {availableSizes[0].size} تا {availableSizes[availableSizes.length - 1].size}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-col">
            {product.compareAtPrice && (
              <span className="text-xs tabular-nums text-ink-muted line-through">
                {formatPrice(product.compareAtPrice, product.currency)}
              </span>
            )}
            <span className="text-sm font-bold tabular-nums text-ink">
              {formatPrice(product.price, product.currency)}
            </span>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addItem(product, 1, firstAvailableSize)}
            className="min-h-[40px] border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-btn hover:bg-btn hover:text-btn-fg disabled:cursor-not-allowed disabled:border-line disabled:text-ink-muted disabled:hover:bg-surface whitespace-nowrap shrink-0"
          >
            {product.inStock ? staticUiLabels.addToCart : staticUiLabels.outOfStock}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
