import { Link } from 'react-router-dom';
import { Ruler } from 'lucide-react';
import { toPersianDigits } from '../../utils/formatters';

export function SizeSelector({ sizes = [], selectedSize, onSelect }) {
  if (!sizes || sizes.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink-secondary">
          انتخاب سایز (EU)
          {selectedSize && (
            <span className="mr-2 font-normal text-ink-muted">
              · سایز {selectedSize}
            </span>
          )}
        </span>
        <Link
          to="/guide"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
        >
          <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
          <span>راهنمای سایز</span>
        </Link>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
        {sizes.map((item) => {
          const isAvailable = item.stock > 0;
          const isSelected = selectedSize === item.size;

          return (
            <button
              key={item.size}
              type="button"
              disabled={!isAvailable}
              onClick={() => onSelect(item.size)}
              aria-pressed={isSelected}
              title={
                isAvailable
                  ? `موجودی: ${toPersianDigits(item.stock)} جفت`
                  : 'ناموجود'
              }
              className={`min-h-[44px] border text-sm font-medium tabular-nums transition-colors ${
                isSelected
                  ? 'border-btn bg-btn text-btn-fg'
                  : isAvailable
                    ? 'border-line-strong bg-surface text-ink hover:border-ink'
                    : 'cursor-not-allowed border-line bg-surface-muted text-ink-muted line-through opacity-60'
              }`}
            >
              {item.size}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SizeSelector;
