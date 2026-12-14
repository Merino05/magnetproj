/**
 * ثابت‌های کلیدی و پیام‌های استاندارد UI (جدا از داده‌های داینامیک بک‌اند)
 */

export const STORAGE_KEYS = Object.freeze({
  ACCESS_TOKEN: 'gaam_access_token',
  REFRESH_TOKEN: 'gaam_refresh_token',
  USER_PROFILE: 'gaam_user_profile',
  CART_ITEMS: 'gaam_cart_items',
  SAVED_ORDERS: 'gaam_saved_orders',
  DISMISSED_ANNOUNCEMENT: 'gaam_dismissed_announcement',
  THEME: 'gaam_theme',
});

export const PAGINATION_DEFAULTS = Object.freeze({
  PAGE: 1,
  PAGE_SIZE: 12,
});

export const SHIPPING_CONFIG = Object.freeze({
  FREE_SHIPPING_THRESHOLD: 4500000, // ۴,۵۰۰,۰۰۰ تومان
  STANDARD_SHIPPING_COST: 140000, // ۱۴۰,۰۰۰ تومان
});

export const AUTH_EVENTS = Object.freeze({
  SESSION_EXPIRED: 'gaam:auth:session-expired',
});

export const COMMON_MESSAGES = Object.freeze({
  GENERIC_ERROR: 'خطایی در پردازش درخواست رخ داد. لطفاً دوباره تلاش کنید.',
  NETWORK_ERROR: 'امکان برقراری ارتباط با سرور وجود ندارد. لطفاً اتصال اینترنت خود را بررسی کنید.',
  TIMEOUT_ERROR: 'پاسخ‌گویی سرور بیش از حد طول کشید. لطفاً مجدداً تلاش کنید.',
  UNAUTHORIZED: 'نشست کاربری شما منقضی شده است. لطفاً دوباره وارد شوید.',
  FORBIDDEN: 'شما مجوز دسترسی به این بخش را ندارید.',
  NOT_FOUND: 'مورد درخواستی یافت نشد.',
  VALIDATION_ERROR: 'لطفاً خطاهای فرم را بررسی و اصلاح کنید.',
  EMPTY_CART: 'سبد خرید شما در حال حاضر خالی است.',
  ADDED_TO_CART: 'کفش به سبد خرید اضافه شد.',
});
