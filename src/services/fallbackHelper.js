import { env } from '../config/env';

/**
 * تشخیص خطاهایی که نشان‌دهنده در دسترس نبودن سرور یا خطای سمت سرور هستند:
 * - Network Error (عدم پاسخ سرور، قطعی شبکه یا خاموش بودن بک‌اند جنگو)
 * - Timeout (ECONNABORTED)
 * - خطاهای 5xx سرور
 */
export function isRecoverableServerError(error) {
  if (!error) return false;

  // نبود response یعنی Network Error یا Timeout
  if (!error.response) {
    return true;
  }

  const status = error.response.status;
  return status >= 500 && status < 600;
}

/**
 * الگوی شرطی اجرای سرویس با Fallback خودکار به داده‌های استاتیک src/data/
 * - اگر VITE_USE_STATIC_FALLBACK=true باشد، مستقیماً داده استاتیک را برمی‌گرداند.
 * - در غیر این صورت، درخواست را به سرور ارسال می‌کند و در صورت Network/Timeout/5xx
 *   به‌صورت خودکار بدون کرش کردن UI داده استاتیک را جایگزین می‌کند.
 */
export async function withStaticFallback(apiFetcher, fallbackProvider, options = {}) {
  const { allowNotFoundFallback = false } = options;

  if (env.USE_STATIC_FALLBACK) {
    const data = await fallbackProvider();
    return {
      data,
      isFallback: true,
    };
  }

  try {
    const data = await apiFetcher();
    return {
      data,
      isFallback: false,
    };
  } catch (error) {
    const status = error?.response?.status;
    const shouldFallback =
      isRecoverableServerError(error) || (allowNotFoundFallback && status === 404);

    if (shouldFallback) {
      const data = await fallbackProvider();
      return {
        data,
        isFallback: true,
      };
    }

    // خطاهای منطقی مثل 400 یا 401 یا 403 به لایه بالاتر منتقل می‌شوند
    throw error;
  }
}
