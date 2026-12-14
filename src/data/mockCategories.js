/**
 * دسته‌بندی‌های فروشگاه کفش گام (سازگار با DRF)
 */

export const mockCategories = {
  count: 4,
  next: null,
  previous: null,
  results: [
    {
      id: 1,
      name: 'کتانی چرم روزمره',
      slug: 'sneakers',
      description: 'کتانی‌های مینیمال چرم طبیعی برای استفاده شهری و روزانه',
      image_url: '/src/assets/images/shoe_leather_sneaker_1797235968421.jpg',
      product_count: 14,
      is_active: true,
      order: 1,
    },
    {
      id: 2,
      name: 'بوت و نیم‌بوت',
      slug: 'boots',
      description: 'چلسی بوت جیر و چرم دست‌دوز با زیره کرپ و عاج‌دار مقاوم',
      image_url: '/src/assets/images/shoe_chelsea_boot_1797235968751.jpg',
      product_count: 9,
      is_active: true,
      order: 2,
    },
    {
      id: 3,
      name: 'رانینگ و پیاده‌روی',
      slug: 'running',
      description: 'کفش‌های فنی سبک با جذب ضربه پیشرفته و رویه مش تنفس‌پذیر',
      image_url: '/src/assets/images/shoe_runner_performance_1797235969097.jpg',
      product_count: 11,
      is_active: true,
      order: 3,
    },
    {
      id: 4,
      name: 'لوفر و رسمی',
      slug: 'loafers',
      description: 'پنی لوفر و کفش‌های رسمی دست‌دوز با چرم گوساله پرداخت‌شده',
      image_url: '/src/assets/images/shoe_penny_loafer_1797235968875.jpg',
      product_count: 7,
      is_active: true,
      order: 4,
    },
  ],
};

export default mockCategories;
