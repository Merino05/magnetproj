import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice, toPersianDigits } from '../../utils/formatters';
import { SmartImage } from '../common/SmartImage';

export function CartItemRow({ item, onUpdateQuantity, onRemove, onNavigate }) {
  const itemKey = item.cartKey || String(item.id);

  return (
    <li className="flex gap-4 py-4">
      <Link
        to={`/products/${item.slug}`}
        onClick={onNavigate}
        className="h-24 w-24 shrink-0 overflow-hidden bg-surface-muted"
      >
        <SmartImage
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              to={`/products/${item.slug}`}
              onClick={onNavigate}
              className="text-sm font-semibold text-ink hover:underline"
            >
              {item.title}
            </Link>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              {item.selectedSize && (
                <span className="tabular-nums">سایز {item.selectedSize}</span>
              )}
              {item.colorName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.colorName}</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRemove(itemKey)}
            aria-label={`حذف ${item.title}`}
            className="p-1 text-ink-muted transition-colors hover:text-red-700 dark:hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="inline-flex items-center border border-line-strong bg-surface">
            <button
              type="button"
              onClick={() => onUpdateQuantity(itemKey, item.quantity - 1)}
              aria-label="کاهش تعداد"
              className="flex h-8 w-8 items-center justify-center text-ink-secondary transition-colors hover:bg-surface-muted"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[2rem] text-center text-xs font-medium tabular-nums text-ink">
              {toPersianDigits(item.quantity)}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(itemKey, item.quantity + 1)}
              aria-label="افزایش تعداد"
              className="flex h-8 w-8 items-center justify-center text-ink-secondary transition-colors hover:bg-surface-muted"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <span className="text-sm font-bold tabular-nums text-ink">
            {formatPrice(item.price * item.quantity, item.currency)}
          </span>
        </div>
      </div>
    </li>
  );
}

export default CartItemRow;
