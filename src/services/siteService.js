import { ENDPOINTS } from '../config/endpoints';
import { mockBanners } from '../data/mockBanners';
import { dynamicSiteSettingsFallback } from '../data/siteConfig';
import {
  adaptBanner,
  adaptPaginatedResponse,
  adaptSiteSettings,
} from '../utils/caseConverter';
import { apiClient } from './apiClient';
import { withStaticFallback } from './fallbackHelper';

/**
 * سرویس دریافت تنظیمات پویا، منوهای هدر/فوتر، بنرها و ارسال پیام‌های عمومی
 */
export const siteService = {
  async getSiteSettings() {
    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.SITE.SETTINGS);
        return adaptSiteSettings(response.data);
      },
      () => adaptSiteSettings(dynamicSiteSettingsFallback),
      { allowNotFoundFallback: true }
    );
  },

  async getBanners(position = null) {
    return withStaticFallback(
      async () => {
        const params = position ? { position } : undefined;
        const response = await apiClient.get(ENDPOINTS.SITE.BANNERS, { params });
        const adapted = adaptPaginatedResponse(response.data, adaptBanner);
        return adapted.items.filter((banner) => banner.isActive);
      },
      () => {
        const adapted = adaptPaginatedResponse(mockBanners, adaptBanner);
        const active = adapted.items.filter((banner) => banner.isActive);
        return position ? active.filter((banner) => banner.position === position) : active;
      },
      { allowNotFoundFallback: true }
    );
  },

  async subscribeNewsletter(email) {
    return withStaticFallback(
      async () => {
        const response = await apiClient.post(ENDPOINTS.SITE.NEWSLETTER_SUBSCRIBE, { email });
        return response.data;
      },
      () => ({ ok: true, email })
    );
  },

  async sendContactMessage(payload) {
    return withStaticFallback(
      async () => {
        const response = await apiClient.post(ENDPOINTS.SITE.CONTACT_MESSAGE, {
          full_name: payload.fullName,
          email: payload.email,
          message: payload.message,
        });
        return response.data;
      },
      () => ({ ok: true, receivedAt: new Date().toISOString() })
    );
  },
};

export default siteService;
