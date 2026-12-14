/**
 * توابع فرمت‌دهی اعداد، قیمت و تاریخ مطابق استاندارد فارسی (RTL)
 */

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * تبدیل ارقام انگلیسی به فارسی
 */
export function toPersianDigits(input) {
  if (input === null || input === undefined) return '';
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/**
 * تبدیل ارقام فارسی و عربی به انگلیسی (مفید برای ارسال مقادیر عددی یا شماره موبایل به بک‌اند)
 */
export function toEnglishDigits(input) {
  if (input === null || input === undefined) return '';
  return String(input)
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

/**
 * فرمت قیمت به تومان با جداکننده هزارگان فارسی
 */
export function formatPrice(amount, currency = 'تومان') {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) return `۰ ${currency}`;
  const formatted = new Intl.NumberFormat('fa-IR').format(Math.round(numeric));
  return currency ? `${formatted} ${currency}` : formatted;
}

/**
 * فرمت تاریخ میلادی/ISO دریافتی از جنگو به تقویم جلالی (شمسی)
 */
export function formatJalaliDate(isoDate, options = {}) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  }).format(date);
}
