import { useEffect, useState } from 'react';

/**
 * هوک تاخیر (Debounce) برای جستجو و فیلترهای لایو بدون ارسال درخواست اضافی به سرور جنگو
 */
export function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
