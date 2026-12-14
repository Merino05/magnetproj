import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SHIPPING_CONFIG, STORAGE_KEYS } from '../config/constants';

const CartContext = createContext(null);

const VALID_PROMOS = {
  GAAM10: { code: 'GAAM10', discountRate: 0.1, label: '۱۰٪ تخفیف کد GAAM10' },
  WELCOME15: { code: 'WELCOME15', discountRate: 0.15, label: '۱۵٪ تخفیف خوش‌آمدگویی' },
};

function loadPersistedCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART_ITEMS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * مدیریت وضعیت سبد خرید با پشتیبانی از سایز کفش، رنگ، کد تخفیف و آستانه ارسال رایگان
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(loadPersistedCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART_ITEMS, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addItem = useCallback((product, quantity = 1, selectedSize = null) => {
    if (!product || !product.id) return;

    const fallbackSize =
      selectedSize ||
      product.sizes?.find((s) => s.stock > 0)?.size ||
      '۴۱';

    const cartKey = `${product.id}__${fallbackSize}`;

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }

      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          slug: product.slug,
          title: product.title,
          price: Number(product.price || 0),
          compareAtPrice: product.compareAtPrice ? Number(product.compareAtPrice) : null,
          currency: product.currency || 'تومان',
          imageUrl: product.imageUrl || '',
          selectedSize: fallbackSize,
          colorName: product.colorName || '',
          quantity,
        },
      ];
    });
    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((cartKey, quantity) => {
    const safeQuantity = Number(quantity);
    if (!Number.isFinite(safeQuantity) || safeQuantity <= 0) {
      setItems((prev) => prev.filter((item) => (item.cartKey || String(item.id)) !== cartKey));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        (item.cartKey || String(item.id)) === cartKey
          ? { ...item, quantity: safeQuantity }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((cartKey) => {
    setItems((prev) => prev.filter((item) => (item.cartKey || String(item.id)) !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback((rawCode) => {
    const normalized = String(rawCode || '').trim().toUpperCase();
    const match = VALID_PROMOS[normalized];
    if (!match) {
      return { ok: false, message: 'کد تخفیف وارد شده معتبر نیست.' };
    }
    setPromoCode(match);
    return { ok: true, message: `${match.label} با موفقیت اعمال شد.` };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const promoDiscount = promoCode ? Math.round(subtotal * promoCode.discountRate) : 0;
    const netSubtotal = Math.max(0, subtotal - promoDiscount);
    const qualifiesForFreeShipping =
      netSubtotal >= SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD;
    const remainingForFreeShipping = Math.max(
      0,
      SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD - netSubtotal
    );
    const shippingCost =
      items.length === 0 || qualifiesForFreeShipping
        ? 0
        : SHIPPING_CONFIG.STANDARD_SHIPPING_COST;

    return {
      itemCount,
      subtotal,
      promoDiscount,
      netSubtotal,
      shippingCost,
      total: netSubtotal + shippingCost,
      qualifiesForFreeShipping,
      remainingForFreeShipping,
    };
  }, [items, promoCode]);

  const value = useMemo(
    () => ({
      items,
      ...summary,
      promoCode,
      applyPromoCode,
      removePromoCode,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      toggleDrawer: () => setIsDrawerOpen((prev) => !prev),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      summary,
      promoCode,
      applyPromoCode,
      removePromoCode,
      isDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart باید درون CartProvider استفاده شود.');
  }
  return context;
}
