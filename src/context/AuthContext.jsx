import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { AUTH_EVENTS } from '../config/constants';
import { tokenStorage } from '../services/apiClient';
import { authService, getCachedUser } from '../services/authService';
import { parseDrfError } from '../utils/drfErrorParser';

export const AuthContext = createContext(null);

/**
 * مدیریت وضعیت احراز هویت SimpleJWT در کل اپلیکیشن
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCachedUser());
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const clearSession = useCallback(() => {
    tokenStorage.clearTokens();
    setUser(null);
  }, []);

  // بررسی نشست فعال هنگام بارگذاری اولیه برنامه
  useEffect(() => {
    let active = true;

    async function bootstrapAuth() {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        if (active) setLoading(false);
        return;
      }

      try {
        const profile = await authService.fetchProfile();
        if (active) {
          setUser(profile);
        }
      } catch {
        if (active) {
          clearSession();
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    bootstrapAuth();

    // گوش دادن به رویداد انقضای توکن از لایه apiClient
    const handleSessionExpired = () => {
      clearSession();
    };

    window.addEventListener(AUTH_EVENTS.SESSION_EXPIRED, handleSessionExpired);
    return () => {
      active = false;
      window.removeEventListener(AUTH_EVENTS.SESSION_EXPIRED, handleSessionExpired);
    };
  }, [clearSession]);

  const login = useCallback(async (credentials) => {
    setAuthError(null);
    try {
      const result = await authService.login(credentials);
      setUser(result.user);
      return { ok: true, user: result.user };
    } catch (error) {
      const parsed = parseDrfError(error);
      setAuthError(parsed.message);
      return { ok: false, error: parsed };
    }
  }, []);

  const register = useCallback(async (payload) => {
    setAuthError(null);
    try {
      const result = await authService.register(payload);
      if (result.user) {
        setUser(result.user);
      }
      return { ok: true, user: result.user };
    } catch (error) {
      const parsed = parseDrfError(error);
      setAuthError(parsed.message);
      return { ok: false, error: parsed };
    }
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    setAuthError(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      authError,
      clearAuthError: () => setAuthError(null),
      login,
      register,
      logout,
    }),
    [user, loading, authError, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
