import { COMMON_MESSAGES } from '../config/constants';
import { toCamelKey } from './caseConverter';

/**
 * استخراج و یکپارچه‌سازی خطاهای استاندارد Django REST Framework (DRF)
 * پشتیبانی از:
 * 1) { detail: "..." }
 * 2) { non_field_errors: ["..."] }
 * 3) خطاهای فیلدمحور: { email: ["..."], password: ["..."] }
 * 4) جلوگیری از نمایش پیام‌های سیستمی/تکنیکال به کاربر نهایی
 */

const STATUS_FALLBACKS = {
  400: COMMON_MESSAGES.VALIDATION_ERROR,
  401: COMMON_MESSAGES.UNAUTHORIZED,
  403: COMMON_MESSAGES.FORBIDDEN,
  404: COMMON_MESSAGES.NOT_FOUND,
  429: 'تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً کمی صبر کنید.',
};

function extractFirstMessage(value) {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && value.length > 0) {
    return extractFirstMessage(value[0]);
  }
  if (value && typeof value === 'object') {
    const firstKey = Object.keys(value)[0];
    if (firstKey) return extractFirstMessage(value[firstKey]);
  }
  return '';
}

export function parseDrfError(error) {
  // خطاهای شبکه یا تایم‌اوت بدون پاسخ سرور
  if (!error || !error.response) {
    if (error?.code === 'ECONNABORTED') {
      return {
        message: COMMON_MESSAGES.TIMEOUT_ERROR,
        fieldErrors: {},
        status: null,
        isNetworkError: true,
      };
    }
    return {
      message: COMMON_MESSAGES.NETWORK_ERROR,
      fieldErrors: {},
      status: null,
      isNetworkError: true,
    };
  }

  const { status, data } = error.response;
  const fieldErrors = {};

  // برای خطاهای ۵۰۰+ هیچ جزئیات سیستمی سرور به کاربر نشان داده نمی‌شود
  if (status >= 500) {
    return {
      message: COMMON_MESSAGES.GENERIC_ERROR,
      fieldErrors: {},
      status,
      isNetworkError: false,
    };
  }

  let message = STATUS_FALLBACKS[status] || COMMON_MESSAGES.GENERIC_ERROR;

  if (data && typeof data === 'object' && !Array.isArray(data)) {
    if (typeof data.detail === 'string' && data.detail.trim()) {
      message = data.detail;
    } else if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0) {
      message = extractFirstMessage(data.non_field_errors);
    } else if (typeof data.message === 'string' && data.message.trim()) {
      message = data.message;
    }

    // نگاشت خطاهای فیلدمحور DRF با تبدیل کلیدهای snake_case به camelCase
    Object.entries(data).forEach(([key, val]) => {
      if (key === 'detail' || key === 'non_field_errors' || key === 'message') return;
      const msg = extractFirstMessage(val);
      if (msg) {
        fieldErrors[toCamelKey(key)] = msg;
      }
    });

    if (
      Object.keys(fieldErrors).length > 0 &&
      message === STATUS_FALLBACKS[400]
    ) {
      message = Object.values(fieldErrors)[0];
    }
  } else if (Array.isArray(data) && data.length > 0) {
    message = extractFirstMessage(data) || message;
  }

  return {
    message,
    fieldErrors,
    status,
    isNetworkError: false,
  };
}

export default parseDrfError;
