/**
 * بنرهای داینامیک فروشگاه کفش گام
 */
export const mockBanners = {
  count: 2,
  next: null,
  previous: null,
  results: [
    {
      id: 1,
      kicker: 'کلکسیون جدید پاییز و زمستان ۱۴۰۵',
      title: 'هر گام، توازنِ چرم اصیل و طراحی معاصر',
      subtitle:
        'مجموعه منتخب کتانی‌های چرم فول‌گرین، چلسی بوت‌های جیر آب‌گریز و لوفرهای دست‌دوز با قالب مهندسی‌شده برای راحتی تمام‌روز.',
      cta_label: 'مشاهده کلکسیون کفش‌ها',
      cta_url: '/products',
      image_url: '/src/assets/images/hero_footwear_editorial_1797235968336.jpg',
      mobile_image_url: '/src/assets/images/hero_footwear_editorial_1797235968336.jpg',
      gallery_images: [
        '/src/assets/images/hero_footwear_editorial_1797235968336.jpg',
        '/src/assets/images/shoe_leather_sneaker_1797235968421.jpg',
        '/src/assets/images/shoe_chelsea_boot_1797235968751.jpg',
        '/src/assets/images/shoe_penny_loafer_1797235968875.jpg',
        '/src/assets/images/shoe_runner_performance_1797235969097.jpg',
        '/src/assets/images/blog_shoe_craftsmanship_1797235971014.jpg',
      ],
      position: 'hero',
      is_active: true,
      order: 1,
    },
    {
      id: 2,
      kicker: 'جشنواره فصل گام',
      title: 'تا ۲۰٪ تخفیف روی مدل‌های منتخب و پرفروش',
      subtitle: 'ارسال رایگان سفارش‌های بالای ۴,۵۰۰,۰۰۰ تومان و تعویض سایز ۷ روزه.',
      cta_label: 'مشاهده تخفیف‌ها',
      cta_url: '/offers',
      image_url: '/src/assets/images/shoe_chelsea_boot_1797235968751.jpg',
      mobile_image_url: '/src/assets/images/shoe_chelsea_boot_1797235968751.jpg',
      position: 'secondary',
      is_active: true,
      order: 2,
    },
  ],
};

export default mockBanners;