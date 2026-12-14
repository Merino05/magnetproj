/**
 * تاریخچه سفارش‌های نمونه برای حساب کاربری و تست آفلاین
 */

export const mockOrders = {
  count: 2,
  next: null,
  previous: null,
  results: [
    {
      id: 'GM-1041',
      status: 'delivered',
      status_label: 'تحویل شده',
      created_at: '2026-11-10T14:20:00Z',
      total_amount: 4250000,
      delivery_method_title: 'پیک اختصاصی تهران',
      tracking_code: 'TRK-882941',
      items: [
        {
          title: 'کتانی چرم مینیمال «آریا» شیری',
          size: '۴۱',
          quantity: 1,
          price: 4250000,
        },
      ],
    },
    {
      id: 'GM-1036',
      status: 'shipped',
      status_label: 'در حال ارسال',
      created_at: '2026-11-28T09:15:00Z',
      total_amount: 5850000,
      delivery_method_title: 'پست پیشتاز سراسر کشور',
      tracking_code: '294810004819204',
      items: [
        {
          title: 'چلسی بوت جیر «سپند» قهوه‌ای اسپرسو',
          size: '۴۲',
          quantity: 1,
          price: 5850000,
        },
      ],
    },
  ],
};

export default mockOrders;
