import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dynamicSiteSettingsFallback } from '../data/siteConfig';
import { siteService } from '../services/siteService';
import { adaptSiteSettings } from '../utils/caseConverter';

const SiteSettingsContext = createContext(null);

/**
 * مدیریت وضعیت سراسری تنظیمات سایت (منوهای هدر، فوتر، اطلاعات تماس، درباره ما و بنر اعلان)
 * در لحظه بارگذاری از siteService دریافت می‌شود و در نبود سرور به fallback می‌افتد.
 */
export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() =>
    adaptSiteSettings(dynamicSiteSettingsFallback)
  );
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const result = await siteService.getSiteSettings();
      if (result?.data) {
        setSettings(result.data);
      }
      setIsFallback(Boolean(result?.isFallback));
    } catch {
      setSettings(adaptSiteSettings(dynamicSiteSettingsFallback));
      setIsFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const value = useMemo(
    () => ({
      settings,
      loading,
      isFallback,
      refreshSettings: loadSettings,
    }),
    [settings, loading, isFallback, loadSettings]
  );

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error('useSiteSettings باید درون SiteSettingsProvider استفاده شود.');
  }
  return context;
}
