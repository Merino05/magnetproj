import { resolveMediaUrl } from './mediaUrl';

export function toCamelKey(key) {
  if (typeof key !== 'string') return key;
  return key.replace(/_([a-z0-9])/g, (_, char) => char.toUpperCase());
}

export function toSnakeKey(key) {
  if (typeof key !== 'string') return key;
  return key
    .replace(/([A-Z])/g, (letter) => `_${letter.toLowerCase()}`)
    .replace(/^_/, '');
}

const isPlainObject = (value) =>
  Boolean(value) &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  !(value instanceof Date);

export function snakeToCamel(input) {
  if (Array.isArray(input)) {
    return input.map(snakeToCamel);
  }
  if (isPlainObject(input)) {
    return Object.entries(input).reduce((acc, [key, value]) => {
      acc[toCamelKey(key)] = snakeToCamel(value);
      return acc;
    }, {});
  }
  return input;
}

export function camelToSnake(input) {
  if (Array.isArray(input)) {
    return input.map(camelToSnake);
  }
  if (isPlainObject(input)) {
    return Object.entries(input).reduce((acc, [key, value]) => {
      acc[toSnakeKey(key)] = camelToSnake(value);
      return acc;
    }, {});
  }
  return input;
}

export function adaptPaginatedResponse(payload, itemAdapter = snakeToCamel) {
  if (Array.isArray(payload)) {
    const items = payload.map(itemAdapter);
    return { count: items.length, next: null, previous: null, items };
  }

  const normalized = payload || {};
  const rawResults = Array.isArray(normalized.results)
    ? normalized.results
    : Array.isArray(normalized.items)
      ? normalized.items
      : [];
  
  return {
    count: typeof normalized.count === 'number' ? normalized.count : rawResults.length,
    next: normalized.next || null,
    previous: normalized.previous || null,
    items: rawResults.map(itemAdapter),
  };
}

export function adaptCategory(raw) {
  const item = snakeToCamel(raw || {});
  return {
    id: item.id ?? item.slug,
    name: item.name || '',
    slug: item.slug || '',
    description: item.description || '',
    imageUrl: resolveMediaUrl(item.imageUrl || item.image || ''),
    productCount: Number(item.productCount ?? item.productsCount ?? 0),
    isActive: item.isActive ?? true,
    order: Number(item.order ?? 0),
  };
}

export function adaptProduct(raw) {
  const item = snakeToCamel(raw || {});
  const gallery = Array.isArray(item.images)
    ? item.images.map((img) =>
        typeof img === 'string'
          ? { url: resolveMediaUrl(img), alt: item.title || item.name || '' }
          : {
              url: resolveMediaUrl(img.imageUrl || img.image || img.url || ''),
              alt: img.altText || img.alt || item.title || '',
            }
      )
    : [];

  const primaryImage = resolveMediaUrl(
    item.imageUrl || item.thumbnailUrl || item.image || gallery[0]?.url || ''
  );

  const price = Number(item.price ?? 0);
  const compareAtPrice = item.compareAtPrice ? Number(item.compareAtPrice) : null;
  const discountPercent =
    compareAtPrice && compareAtPrice > price
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : Number(item.discountPercent ?? 0);
  
  return {
    id: item.id,
    slug: item.slug || String(item.id || ''),
    title: item.title || item.name || '',
    subtitle: item.subtitle || '',
    description: item.description || '',
    price,
    compareAtPrice,
    discountPercent,
    currency: item.currency || 'تومان',
    sku: item.sku || '',
    stock: Number(item.stock ?? item.stockQuantity ?? 0),
    inStock: item.inStock ?? Number(item.stock ?? item.stockQuantity ?? 1) > 0,
    isActive: item.isActive ?? true,
    isFeatured: Boolean(item.isFeatured),
    isBestseller: Boolean(item.isBestseller),
    salesCount: Number(item.salesCount ?? 0),
    badgeText: item.badgeText || item.tag || '',
    category: item.category
      ? typeof item.category === 'object'
        ? adaptCategory(item.category)
        : { name: item.categoryName || String(item.category), slug: String(item.category) }
      : { name: item.categoryName || 'سایر', slug: item.categorySlug || 'all' },
    imageUrl: primaryImage,
    images: gallery.length > 0 ? gallery : primaryImage ? [{ url: primaryImage, alt: item.title || '' }] : [],
    sizes: Array.isArray(item.sizes) ? item.sizes : [],
    colorName: item.colorName || '',
    colorHex: item.colorHex || '#1c1917',
    material: item.material || '',
    soleType: item.soleType || '',
    fitNote: item.fitNote || '',
    rating: Number(item.rating ?? 0),
    reviewCount: Number(item.reviewCount ?? 0),
    createdAt: item.createdAt || null,
    updatedAt: item.updatedAt || null,
  };
}

export function adaptBlogPost(raw) {
  const item = snakeToCamel(raw || {});
  return {
    id: item.id,
    slug: item.slug || String(item.id || ''),
    title: item.title || '',
    excerpt: item.excerpt || '',
    bodyHtml: item.bodyHtml || item.content || '',
    coverImageUrl: resolveMediaUrl(item.coverImageUrl || item.imageUrl || item.image || ''),
    category: item.category || 'مجله کفش',
    categorySlug: item.categorySlug || 'journal',
    authorName: item.authorName || 'تحریریه گام',
    readingTimeMinutes: Number(item.readingTimeMinutes ?? 4),
    publishedAt: item.publishedAt || item.createdAt || null,
    isFeatured: Boolean(item.isFeatured),
  };
}

export function adaptBanner(raw) {
  const item = snakeToCamel(raw || {});
const rawGallery = Array.isArray(item.galleryImages)
    ? item.galleryImages
   : Array.isArray(item.marqueeImages)
     ? item.marqueeImages
     : [];

  return {
    id: item.id,
    title: item.title || '',
    subtitle: item.subtitle || '',
    kicker: item.kicker || '',
    ctaLabel: item.ctaLabel || 'مشاهده کلکسیون',
    ctaUrl: item.ctaUrl || '/products',
    imageUrl: resolveMediaUrl(item.imageUrl || item.image || ''),
    mobileImageUrl: resolveMediaUrl(item.mobileImageUrl || item.imageUrl || item.image || ''),
    galleryImages: rawGallery
      .map((img) =>
        resolveMediaUrl(typeof img === 'string' ? img : img?.imageUrl || img?.image || img?.url || '')
      )
     .filter(Boolean),
    position: item.position || 'hero',
    isActive: item.isActive ?? true,
    order: Number(item.order ?? 0),
  };
}

export function adaptSiteSettings(raw) {
  const item = snakeToCamel(raw || {});
  return {
    siteName: item.siteName || 'گام',
    siteTagline: item.siteTagline || '',
    logoUrl: resolveMediaUrl(item.logoUrl || item.logo || ''),
    announcement: item.announcement
      ? {
          id: item.announcement.id || 'default',
          text: item.announcement.text || '',
          linkLabel: item.announcement.linkLabel || '',
          linkUrl: item.announcement.linkUrl || '/offers',
          isActive: item.announcement.isActive ?? Boolean(item.announcement.text),
        }
      : null,
    headerMenu: Array.isArray(item.headerMenu)
      ? item.headerMenu.map((link) => ({
          id: link.id || link.url,
          label: link.label || link.title || '',
          url: link.url || '/',
          isExternal: Boolean(link.isExternal),
        }))
      : [],
    footerDescription: item.footerDescription || '',
    footerColumns: Array.isArray(item.footerColumns)
      ? item.footerColumns.map((col) => ({
          id: col.id || col.title,
          title: col.title || '',
          links: Array.isArray(col.links)
            ? col.links.map((link) => ({
                id: link.id || link.url,
                label: link.label || link.title || '',
                url: link.url || '/',
                isExternal: Boolean(link.isExternal),
              }))
            : [],
        }))
      : [],
    contactInfo: {
      phone: item.contactInfo?.phone || '',
      email: item.contactInfo?.email || '',
      address: item.contactInfo?.address || '',
      workingHours: item.contactInfo?.workingHours || '',
      instagramUrl: item.contactInfo?.instagramUrl || '',
      telegramUrl: item.contactInfo?.telegramUrl || '',
    },
    aboutContent: {
      title: item.aboutContent?.title || 'درباره ما',
      lead: item.aboutContent?.lead || '',
      bodyHtml: item.aboutContent?.bodyHtml || '',
      imageUrl: resolveMediaUrl(item.aboutContent?.imageUrl || ''),
      storyHighlights: Array.isArray(item.aboutContent?.storyHighlights)
        ? item.aboutContent.storyHighlights
        : [],
    },
    copyright: item.copyright || '',
  };
}
