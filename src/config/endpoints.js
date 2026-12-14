/**
 * آدرس تمام Endpointهای بک‌اند Django REST Framework
 * تمام مسیرها دارای اسلش پایانی (/) مطابق استاندارد APPEND_SLASH جنگو هستند.
 */

const ensureTrailingSlash = (path) => (path.endsWith('/') ? path : `${path}/`);

export const ENDPOINTS = Object.freeze({
  SITE: Object.freeze({
    SETTINGS: '/api/v1/site/settings/',
    BANNERS: '/api/v1/site/banners/',
    CONTACT_MESSAGE: '/api/v1/site/contact/',
    NEWSLETTER_SUBSCRIBE: '/api/v1/site/newsletter/',
  }),

  CATALOG: Object.freeze({
    CATEGORIES: '/api/v1/categories/',
    CATEGORY_DETAIL: (slug) => ensureTrailingSlash(`/api/v1/categories/${encodeURIComponent(slug)}`),
    PRODUCTS: '/api/v1/products/',
    PRODUCT_DETAIL: (slug) => ensureTrailingSlash(`/api/v1/products/${encodeURIComponent(slug)}`),
  }),

  BLOGS: Object.freeze({
    LIST: '/api/v1/blogs/',
    DETAIL: (slug) => ensureTrailingSlash(`/api/v1/blogs/${encodeURIComponent(slug)}`),
  }),

  AUTH: Object.freeze({
    LOGIN: '/api/v1/auth/token/',
    REFRESH: '/api/v1/auth/token/refresh/',
    REGISTER: '/api/v1/auth/register/',
    ME: '/api/v1/auth/me/',
    LOGOUT: '/api/v1/auth/logout/',
  }),

  CART: Object.freeze({
    DETAIL: '/api/v1/cart/',
    ITEMS: '/api/v1/cart/items/',
  }),

  ORDERS: Object.freeze({
    LIST: '/api/v1/orders/',
    CREATE: '/api/v1/orders/',
    DETAIL: (id) => ensureTrailingSlash(`/api/v1/orders/${encodeURIComponent(id)}`),
    DELIVERY_METHODS: '/api/v1/delivery/methods/',
  }),
});

export default ENDPOINTS;
