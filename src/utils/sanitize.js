import DOMPurify from 'dompurify';

/**
 * ابزارهای پیشگیری از حملات XSS برای محتوای HTML یا لینک‌های دریافتی از بک‌اند
 */

const ALLOWED_TAGS = [
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'ul',
  'ol',
  'li',
  'h2',
  'h3',
  'h4',
  'blockquote',
  'a',
  'span',
];

const ALLOWED_ATTR = ['href', 'target', 'rel', 'class'];

/**
 * پاک‌سازی کامل HTML دریافتی از بک‌اند با DOMPurify
 */
export function sanitizeHtml(dirtyHtml) {
  if (!dirtyHtml || typeof dirtyHtml !== 'string') {
    return '';
  }

  return DOMPurify.sanitize(dirtyHtml, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'style'],
  });
}

/**
 * حذف تمام تگ‌های HTML و بازگرداندن متن خالص
 */
export function stripHtml(input) {
  if (!input || typeof input !== 'string') return '';
  return DOMPurify.sanitize(input, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim();
}

/**
 * بررسی ایمنی URL برای جلوگیری از javascript: یا data:text/html
 */
export function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return true;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:';
  } catch {
    return false;
  }
}

export function getSafeUrl(url, fallback = '/') {
  return isSafeUrl(url) ? url : fallback;
}
