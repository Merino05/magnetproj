import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/mediaUrl';

export function SmartImage({
  src,
  alt = '',
  className = '',
  fallbackTitle = '',
  loading = 'lazy',
}) {
  const resolvedSrc = resolveMediaUrl(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'تصویر محصول'}
        className={`flex flex-col items-center justify-center bg-surface-muted p-4 text-center text-ink-muted ${className}`}
      >
        <ImageOff className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
        {(fallbackTitle || alt) && (
          <span className="mt-2 line-clamp-2 max-w-[16ch] text-xs font-medium text-ink-secondary">
            {fallbackTitle || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default SmartImage;
