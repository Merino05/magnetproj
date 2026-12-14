/**
 * داده‌های استاتیک و Fallback تنظیمات فروشگاه تخصصی کفش گام
 * - dynamicSiteSettingsFallback مطابق پاسخ استاندارد Django REST Framework
 * - staticUiLabels متون ثابت رابط کاربری
 */

export const dynamicSiteSettingsFallback = {
  site_name: 'گام',
  site_tagline: 'استودیو کفش چرم دست‌دوز، بوت و کتانی روزمره',
  logo_url: '',
  announcement: {
    id: 'winter-footwear-offer',
    text: 'ارسال رایگان برای سفارش‌های بالای ۴,۵۰۰,۰۰۰ تومان · تا ۲۰٪ تخفیف کلکسیون فصل',
    link_label: 'تخفیف‌ها و پرفروش‌ها',
    link_url: '/offers',
    is_active: true,
  },
  header_menu: [
    { id: 'home', label: 'خانه', url: '/', is_external: false },
    { id: 'products', label: 'کفش‌ها', url: '/products', is_external: false },
    { id: 'offers', label: 'تخفیف و پرفروش', url: '/offers', is_external: false },
    { id: 'guide', label: 'راهنمای سایز', url: '/guide', is_external: false },
    { id: 'blogs', label: 'مجله گام', url: '/blogs', is_external: false },
  ],
  footer_description:
    'گام فروشگاه تخصصی کفش و کتانی است که با تمرکز بر ارگونومی پا، چرم طبیعی دباغی گیاهی و دوخت استاندارد، کفش‌هایی ماندگار برای استفاده روزمره و رسمی طراحی و عرضه می‌کند.',
  footer_columns: [
    {
      id: 'shop',
      title: 'کلکسیون کفش',
      links: [
        { id: 'all-shoes', label: 'همه کفش‌ها', url: '/products', is_external: false },
        { id: 'offers', label: 'تخفیف‌ها و پرفروش‌ها', url: '/offers', is_external: false },
        { id: 'sneakers', label: 'کتانی چرم روزمره', url: '/products?category=sneakers', is_external: false },
        { id: 'boots', label: 'بوت و نیم‌بوت جیر', url: '/products?category=boots', is_external: false },
      ],
    },
    {
      id: 'guide-care',
      title: 'راهنما و مجله',
      links: [
        { id: 'size-guide', label: 'راهنمای سایز و نگهداری', url: '/guide', is_external: false },
        { id: 'blogs', label: 'مجله تخصصی کفش', url: '/blogs', is_external: false },
        { id: 'delivery', label: 'شیوه‌های ارسال و تحویل', url: '/delivery', is_external: false },
        { id: 'cart', label: 'سبد خرید', url: '/cart', is_external: false },
      ],
    },
    {
      id: 'company',
      title: 'فروشگاه گام',
      links: [
        { id: 'about', label: 'درباره ما', url: '/about', is_external: false },
        { id: 'contact', label: 'تماس با ما', url: '/contact', is_external: false },
        { id: 'account', label: 'حساب کاربری', url: '/account', is_external: false },
        { id: 'login', label: 'ورود و ثبت‌نام', url: '/login', is_external: false },
      ],
    },
  ],
  contact_info: {
    phone: '۰۲۱-۲۲۶۴۹۸۱۰',
    email: 'atelier@gaam-shoes.ir',
    address: 'تهران، خیابان جردن، بلوار ناهید شرقی، پلاک ۱۸، استودیو گام',
    working_hours: 'شنبه تا پنج‌شنبه ۱۰ الی ۲۱ · جمعه‌ها ۱۲ الی ۲۰',
    instagram_url: 'https://instagram.com',
    telegram_url: 'https://t.me',
  },
  about_content: {
    title: 'داستان استودیو کفش گام',
    lead: 'جایی که قالب‌سازی دقیق آناتومیک با هنر دست کفاشان معاصر پیوند می‌خورد.',
    image_url: '/src/assets/images/blog_shoe_craftsmanship_1797235971014.jpg',
    body_html:
      '<p>فروشگاه و کارگاه <strong>گام</strong> با این باور شکل گرفت که یک جفت کفش خوب باید هم‌زمان سبک، بادوام و هماهنگ با فرم طبیعی کف پا باشد. ما به جای تولید انبوه با روکش‌های مصنوعی، از چرم گاوی تمام‌رنگ، جیر آب‌گریز و زیره‌های انعطاف‌پذیر کرپ و EVA استفاده می‌کنیم.</p><p>هر مدل پیش از عرضه، مراحل کنترل کیفی دوخت، تست انعطاف زیره و استاندارد سایزبندی را طی می‌کند و با ضمانت تعویض سایز بدون دردسر به دست شما می‌رسد.</p>',
    story_highlights: [
      { id: 'last', title: 'قالب مهندسی‌شده', value: 'تناسب کامل با آناتومی پا' },
      { id: 'leather', title: 'چرم و جیر طبیعی', value: 'تنفس‌پذیری و عمر طولانی' },
      { id: 'exchange', title: 'ضمانت تعویض سایز', value: 'تا ۷ روز پس از تحویل' },
    ],
  },
  copyright: '© ۱۴۰۵ فروشگاه تخصصی کفش گام. تمامی حقوق محفوظ است.',
};

export const staticUiLabels = Object.freeze({
  brandFallback: 'گام',
  searchPlaceholder: 'جستجوی مدل، جنس یا دسته‌بندی کفش...',
  searchLabel: 'جستجو در کفش‌ها',
  cartTitle: 'سبد خرید',
  openCartLabel: 'مشاهده سبد خرید',
  closeLabel: 'بستن',
  accountLabel: 'حساب کاربری',
  loginLabel: 'ورود / ثبت‌نام',
  logoutLabel: 'خروج از حساب',
  menuOpenLabel: 'باز کردن منوی ناوبری',
  menuCloseLabel: 'بستن منوی ناوبری',
  newsletterTitle: 'خبرنامه استودیو گام',
  newsletterSubtitle: 'اطلاع از عرضه‌های محدود، رنگ‌های جدید و جشنواره‌های فصلی',
  newsletterPlaceholder: 'ایمیل خود را وارد کنید',
  newsletterSubmit: 'عضویت',
  newsletterSuccess: 'ایمیل شما با موفقیت در خبرنامه ثبت شد.',
  skipToContent: 'رفتن به محتوای اصلی',
  freeShippingLabel: 'ارسال رایگان برای سفارش شما فعال است',
  checkoutAction: 'تکمیل سفارش و ارسال',
  viewCartAction: 'مشاهده کامل سبد خرید',
  addToCart: 'افزودن به سبد خرید',
  outOfStock: 'ناموجود',
  selectSizePrompt: 'لطفاً سایز کفش را انتخاب کنید',
});
