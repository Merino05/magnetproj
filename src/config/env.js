/**
 * تنظیمات محیطی برنامه (خوانده شده از import.meta.env)
 * تمام متغیرهای محیطی کلاینت در Vite باید با پیشوند VITE_ تعریف شوند.
 */

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const env = Object.freeze({
  // آدرس پایه سرور جنگو بدون اسلش انتهایی
  API_BASE_URL: rawBaseUrl.replace(/\/+$/, ''),
  // فعال‌سازی حالت داده استاتیک آفلاین (اگر true باشد بدون تماس با سرور از src/data می‌خواند)
  USE_STATIC_FALLBACK:
    String(import.meta.env.VITE_USE_STATIC_FALLBACK ?? 'true').toLowerCase() === 'true',
  // ارسال کوکی‌ها و توکن CSRF در درخواست‌های CORS (در صورت استفاده از Session/Cookie Auth در جنگو)
  WITH_CREDENTIALS:
    String(import.meta.env.VITE_API_WITH_CREDENTIALS ?? 'false').toLowerCase() === 'true',
  // زمان انتظار پیش‌فرض درخواست‌ها (میلی‌ثانیه)
  API_TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT || 10000),
  // وضعیت اجرای برنامه
  IS_DEV: Boolean(import.meta.env.DEV),
});

export default env;
