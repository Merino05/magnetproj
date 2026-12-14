import { SHIPPING_CONFIG } from '../../config/constants';
import { staticUiLabels } from '../../data/siteConfig';
import { formatPrice } from '../../utils/formatters';

export function FreeShippingBar({ netSubtotal, qualifiesForFreeShipping, remainingForFreeShipping }) {
  const progress = Math.min(
    100,
    Math.round((netSubtotal / SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div className="border border-line bg-surface-muted p-4 text-xs text-ink-secondary">
      <div className="flex items-center justify-between gap-2">
        {qualifiesForFreeShipping ? (
          <span className="font-medium text-emerald-800 dark:text-emerald-300">
            {staticUiLabels.freeShippingLabel}
          </span>
        ) : (
          <span>
            با افزودن{' '}
            <strong className="tabular-nums font-semibold text-ink">
              {formatPrice(remainingForFreeShipping)}
            </strong>{' '}
            دیگر ارسال شما رایگان می‌شود.
          </span>
        )}
      </div>
      <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-line">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default FreeShippingBar;
