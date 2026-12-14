import { useCallback, useEffect, useRef, useState } from 'react';
import { parseDrfError } from '../utils/drfErrorParser';

/**
 * هوک عمومی دریافت داده از سرویس‌های دارای Fallback خودکار
 * ویژگی‌ها:
 * - مدیریت وضعیت‌های loading، data، error و isFallback
 * - جلوگیری از Race Condition هنگام تغییر سریع وابستگی‌ها
 */
export function useFetchWithFallback(fetcher, deps = [], options = {}) {
  const { initialData = null, immediate = true } = options;

  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);

  const requestIdRef = useRef(0);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const execute = useCallback(async () => {
    const currentId = ++requestIdRef.current;
    setLoading(true);
    setError(null);

    try {
      const result = await fetcherRef.current();
      if (currentId !== requestIdRef.current) return null;

      // پشتیبانی از هر دو حالت خروجی { data, isFallback } یا داده مستقیم
      if (result && typeof result === 'object' && 'data' in result && 'isFallback' in result) {
        setData(result.data);
        setIsFallback(Boolean(result.isFallback));
        return result.data;
      }

      setData(result);
      setIsFallback(false);
      return result;
    } catch (err) {
      if (currentId !== requestIdRef.current) return null;
      const parsed = parseDrfError(err);
      setError(parsed.message);
      return null;
    } finally {
      if (currentId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (immediate) {
      execute();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [execute, immediate, ...deps]);

  return {
    data,
    loading,
    error,
    isFallback,
    refetch: execute,
  };
}

export default useFetchWithFallback;
