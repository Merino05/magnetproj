import { toEnglishDigits } from './formatters';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const IRAN_MOBILE_REGEX = /^09\d{9}$/;
const POSTAL_CODE_REGEX = /^\d{10}$/;

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

export function isValidIranMobile(phone) {
  if (typeof phone !== 'string') return false;
  const normalized = toEnglishDigits(phone).replace(/[\s-]/g, '');
  return IRAN_MOBILE_REGEX.test(normalized);
}

export function normalizeIranMobile(phone) {
  return toEnglishDigits(phone || '').replace(/[\s-]/g, '');
}

export function isValidPostalCode(code) {
  if (typeof code !== 'string') return false;
  const normalized = toEnglishDigits(code).replace(/[\s-]/g, '');
  return POSTAL_CODE_REGEX.test(normalized);
}

export function isStrongPassword(password) {
  if (typeof password !== 'string') return false;
  return password.length >= 8 && /[a-zA-Z]/.test(password) && /\d/.test(password);
}

export function sanitizeSearchQuery(query, maxLength = 100) {
  if (typeof query !== 'string') return '';
  return query.replace(/[<>]/g, '').trim().slice(0, maxLength);
}

export function validateLoginForm({ username, password }) {
  const errors = {};
  if (!username || !username.trim()) {
    errors.username = 'لطفاً ایمیل یا نام کاربری خود را وارد کنید.';
  }
  if (!password || password.length < 4) {
    errors.password = 'لطفاً رمز عبور معتبر وارد کنید.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateSignupForm({ firstName, lastName, email, phone, password, confirmPassword }) {
  const errors = {};
  if (!firstName || firstName.trim().length < 2) {
    errors.firstName = 'نام باید حداقل ۲ کاراکتر باشد.';
  }
  if (!lastName || lastName.trim().length < 2) {
    errors.lastName = 'نام خانوادگی باید حداقل ۲ کاراکتر باشد.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'نشانی ایمیل معتبر نیست.';
  }
  if (phone && !isValidIranMobile(phone)) {
    errors.phone = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
  }
  if (!isStrongPassword(password)) {
    errors.password = 'رمز عبور باید حداقل ۸ کاراکتر و شامل حرف و عدد باشد.';
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'تکرار رمز عبور با رمز عبور یکسان نیست.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm({ fullName, email, message }) {
  const errors = {};
  if (!fullName || fullName.trim().length < 2) {
    errors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'فرمت ایمیل وارد شده معتبر نیست.';
  }
  if (!message || message.trim().length < 10) {
    errors.message = 'متن پیام باید حداقل ۱۰ کاراکتر باشد.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDeliveryForm({ fullName, phone, province, city, address, postalCode }) {
  const errors = {};
  if (!fullName || fullName.trim().length < 3) {
    errors.fullName = 'نام و نام خانوادگی تحویل‌گیرنده الزامی است.';
  }
  if (!isValidIranMobile(phone)) {
    errors.phone = 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).';
  }
  if (!province || !province.trim()) {
    errors.province = 'لطفاً استان را انتخاب یا وارد کنید.';
  }
  if (!city || !city.trim()) {
    errors.city = 'لطفاً نام شهر را وارد کنید.';
  }
  if (!address || address.trim().length < 10) {
    errors.address = 'لطفاً نشانی دقیق پستی را وارد کنید.';
  }
  if (!isValidPostalCode(postalCode)) {
    errors.postalCode = 'کد پستی باید دقیقاً ۱۰ رقم باشد.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
