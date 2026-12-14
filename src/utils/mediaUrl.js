import { env } from '../config/env';

/**
 * تبدیل مسیر نسبی مدیای جنگو (/media/...) به آدرس کامل URL با استفاده از VITE_API_BASE_URL
 * همزمان مسیرهای کامل http/https، data URL و فایل‌های محلی Vite (/src/assets/...) را حفظ می‌کند.
 */
export function resolveMediaUrl(path) {
  if (!path || typeof path !== 'string') {
    return '';
  }

  const trimmed = path.trim();
  if (!trimmed) return '';

  // اگر آدرس کامل یا data URL باشد
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return trimmed;
  }

  // اگر مسیر استاتیک باندل‌شده در فرانت‌اند Vite باشد
  if (
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/images/')
  ) {
    return trimmed;
  }

  // مسیرهای مدیای جنگو (مثل /media/products/vase.jpg یا media/products/vase.jpg)
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${env.API_BASE_URL}${normalizedPath}`;
}

export default resolveMediaUrl;
