import { useMemo } from 'react';
import { sanitizeHtml } from '../../utils/sanitize';

/**
 * رندر ایمن محتوای HTML دریافتی از بک‌اند جنگو با پاک‌سازی کامل DOMPurify
 * برای جلوگیری قطعی از حملات XSS.
 */
export function SafeHtml({ html, className = '', as: Component = 'div' }) {
  const cleanHtml = useMemo(() => sanitizeHtml(html), [html]);

  if (!cleanHtml) return null;

  return (
    <Component
      className={className}
      dangerouslySetInnerHTML={{ __html: cleanHtml }}
    />
  );
}

export default SafeHtml;
