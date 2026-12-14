import axios from 'axios';
import { AUTH_EVENTS, STORAGE_KEYS } from '../config/constants';
import { ENDPOINTS } from '../config/endpoints';
import { env } from '../config/env';

/**
 * کلاینت مرکزی Axios آماده برای اتصال به Django REST Framework + SimpleJWT
 * ویژگی‌ها:
 * - تنظیم baseURL، timeout و استانداردهای CSRF/CORS (withCredentials و X-CSRFToken)
 * - تزریق خودکار توکن Access در هدر Authorization
 * - مدیریت خودکار خطای 401 با صف درخواست‌ها (Queue) و جلوگیری از لوپ بی‌نهایت Refresh
 */

export const tokenStorage = {
  getAccessToken() {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    } catch {
      return null;
    }
  },
  getRefreshToken() {
    try {
      return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    } catch {
      return null;
    }
  },
  setTokens({ access, refresh }) {
    try {
      if (access) localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access);
      if (refresh) localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refresh);
    } catch {
      // ignore storage quota errors
    }
  },
  clearTokens() {
    try {
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    } catch {
      // ignore storage errors
    }
  },
};

export const apiClient = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: env.API_TIMEOUT,
  withCredentials: env.WITH_CREDENTIALS,
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'Accept-Language': 'fa',
  },
});

// وضعیت صف برای جلوگیری از ارسال همزمان چند درخواست Refresh روی خطاهای 401 متوالی
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, newAccessToken = null) => {
  failedQueue.forEach((pendingPromise) => {
    if (error) {
      pendingPromise.reject(error);
    } else {
      pendingPromise.resolve(newAccessToken);
    }
  });
  failedQueue = [];
};

const notifySessionExpired = () => {
  tokenStorage.clearTokens();
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(AUTH_EVENTS.SESSION_EXPIRED));
  }
};

// تزریق هدر Authorization در صورت وجود Access Token
apiClient.interceptors.request.use(
  (config) => {
    const accessToken = tokenStorage.getAccessToken();
    if (accessToken && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// مدیریت خودکار 401 و تمدید SimpleJWT Refresh Token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const status = error?.response?.status;

    if (!originalRequest || status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || '';
    const isAuthEndpoint =
      requestUrl.includes(ENDPOINTS.AUTH.LOGIN) ||
      requestUrl.includes(ENDPOINTS.AUTH.REFRESH);

    // جلوگیری از لوپ بی‌نهایت در صورت خطای 401 روی خود مسیر Login یا Refresh یا درخواست تکراری
    if (isAuthEndpoint || originalRequest._retry) {
      if (requestUrl.includes(ENDPOINTS.AUTH.REFRESH)) {
        notifySessionExpired();
      }
      return Promise.reject(error);
    }

    const refreshToken = tokenStorage.getRefreshToken();
    if (!refreshToken) {
      notifySessionExpired();
      return Promise.reject(error);
    }

    // اگر در حال تمدید توکن هستیم، درخواست فعلی را در صف قرار می‌دهیم تا پس از تمدید اجرا شود
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((newAccessToken) => {
        originalRequest._retry = true;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // استفاده از axios خام برای جلوگیری از عبور از Interceptorهای apiClient
      const refreshResponse = await axios.post(
        `${env.API_BASE_URL}${ENDPOINTS.AUTH.REFRESH}`,
        { refresh: refreshToken },
        {
          timeout: env.API_TIMEOUT,
          withCredentials: env.WITH_CREDENTIALS,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );

      const newAccess = refreshResponse.data?.access;
      const newRefresh = refreshResponse.data?.refresh;

      if (!newAccess) {
        throw new Error('Missing access token in refresh response');
      }

      tokenStorage.setTokens({ access: newAccess, refresh: newRefresh });
      processQueue(null, newAccess);

      originalRequest.headers.Authorization = `Bearer ${newAccess}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      notifySessionExpired();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default apiClient;
