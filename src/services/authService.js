import { STORAGE_KEYS } from '../config/constants';
import { ENDPOINTS } from '../config/endpoints';
import { env } from '../config/env';
import { camelToSnake, snakeToCamel } from '../utils/caseConverter';
import { apiClient, tokenStorage } from './apiClient';
import { isRecoverableServerError } from './fallbackHelper';

/**
 * سرویس احراز هویت سازگار با Django REST Framework SimpleJWT
 * - در حالت آفلاین یا در دسترس نبودن سرور هنگام توسعه، امکان تست ورود آزمایشی با حساب نمونه وجود دارد.
 */

const MOCK_USER = {
  id: 1,
  username: 'mahoor_demo',
  email: 'demo@mahoor-studio.ir',
  firstName: 'سارا',
  lastName: 'نیک‌روش',
  phone: '09123456789',
  isDemo: true,
};

function saveCachedUser(user) {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    }
  } catch {
    // ignore storage errors
  }
}

export function getCachedUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const authService = {
  async login({ username, password }) {
    if (env.USE_STATIC_FALLBACK) {
      tokenStorage.setTokens({
        access: 'demo_access_token',
        refresh: 'demo_refresh_token',
      });
      const user = { ...MOCK_USER, email: username.includes('@') ? username : MOCK_USER.email };
      saveCachedUser(user);
      return { user, isFallback: true };
    }

    try {
      const response = await apiClient.post(ENDPOINTS.AUTH.LOGIN, {
        username,
        password,
      });

      const { access, refresh, user: rawUser } = response.data || {};
      tokenStorage.setTokens({ access, refresh });

      const user = rawUser ? snakeToCamel(rawUser) : await this.fetchProfile();
      saveCachedUser(user);
      return { user, isFallback: false };
    } catch (error) {
      if (isRecoverableServerError(error)) {
        tokenStorage.setTokens({
          access: 'demo_access_token',
          refresh: 'demo_refresh_token',
        });
        saveCachedUser(MOCK_USER);
        return { user: MOCK_USER, isFallback: true };
      }
      throw error;
    }
  },

  async register(payload) {
    const snakePayload = camelToSnake(payload);

    if (env.USE_STATIC_FALLBACK) {
      const user = {
        ...MOCK_USER,
        firstName: payload.firstName || MOCK_USER.firstName,
        lastName: payload.lastName || MOCK_USER.lastName,
        email: payload.email || MOCK_USER.email,
      };
      tokenStorage.setTokens({
        access: 'demo_access_token',
        refresh: 'demo_refresh_token',
      });
      saveCachedUser(user);
      return { user, isFallback: true };
    }

    const response = await apiClient.post(ENDPOINTS.AUTH.REGISTER, snakePayload);
    const { access, refresh, user: rawUser } = response.data || {};
    if (access) {
      tokenStorage.setTokens({ access, refresh });
    }
    const user = rawUser ? snakeToCamel(rawUser) : null;
    if (user) saveCachedUser(user);
    return { user, isFallback: false };
  },

  async fetchProfile() {
    if (env.USE_STATIC_FALLBACK) {
      return getCachedUser() || MOCK_USER;
    }

    try {
      const response = await apiClient.get(ENDPOINTS.AUTH.ME);
      const user = snakeToCamel(response.data);
      saveCachedUser(user);
      return user;
    } catch (error) {
      if (isRecoverableServerError(error)) {
        return getCachedUser() || MOCK_USER;
      }
      throw error;
    }
  },

  async logout() {
    const refresh = tokenStorage.getRefreshToken();
    try {
      if (!env.USE_STATIC_FALLBACK && refresh) {
        await apiClient.post(ENDPOINTS.AUTH.LOGOUT, { refresh });
      }
    } catch {
      // خروج محلی حتی در صورت خطای شبکه باید کامل انجام شود
    } finally {
      tokenStorage.clearTokens();
      saveCachedUser(null);
    }
  },
};

export default authService;
