import { PAGINATION_DEFAULTS } from '../config/constants';
import { ENDPOINTS } from '../config/endpoints';
import { mockCategories } from '../data/mockCategories';
import { mockProducts } from '../data/mockProducts';
import {
  adaptCategory,
  adaptPaginatedResponse,
  adaptProduct,
} from '../utils/caseConverter';
import { apiClient } from './apiClient';
import { withStaticFallback } from './fallbackHelper';

/**
 * سرویس محصولات و دسته‌بندی‌ها با پشتیبانی از تخفیف‌ها، پرفروش‌ها، صفحه‌بندی DRF و فیلتر محلی Fallback
 */
function filterMockProducts(filters = {}) {
  const {
    category,
    search,
    featured,
    onSale,
    bestseller,
    ordering,
    page = PAGINATION_DEFAULTS.PAGE,
    pageSize = PAGINATION_DEFAULTS.PAGE_SIZE,
  } = filters;

  const adapted = adaptPaginatedResponse(mockProducts, adaptProduct);
  let items = adapted.items.filter((item) => item.isActive);

  if (category && category !== 'all') {
    items = items.filter((item) => item.category?.slug === category);
  }

  if (featured) {
    items = items.filter((item) => item.isFeatured);
  }

  if (onSale) {
    items = items.filter((item) => item.compareAtPrice && item.compareAtPrice > item.price);
  }

  if (bestseller) {
    items = items.filter((item) => item.isBestseller);
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.category?.name.toLowerCase().includes(q)
    );
  }

  if (ordering === 'price') {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (ordering === '-price') {
    items = [...items].sort((a, b) => b.price - a.price);
  } else if (ordering === '-sales_count') {
    items = [...items].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
  } else if (ordering === '-created_at') {
    items = [...items].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  const totalCount = items.length;
  const startIndex = (page - 1) * pageSize;
  const pagedItems = items.slice(startIndex, startIndex + pageSize);

  return {
    count: totalCount,
    next: startIndex + pageSize < totalCount ? `?page=${page + 1}` : null,
    previous: page > 1 ? `?page=${page - 1}` : null,
    items: pagedItems,
  };
}

export const productService = {
  async getProducts(filters = {}) {
    const {
      page = PAGINATION_DEFAULTS.PAGE,
      pageSize = PAGINATION_DEFAULTS.PAGE_SIZE,
      category,
      search,
      featured,
      onSale,
      bestseller,
      ordering,
    } = filters;

    const params = {
      page,
      page_size: pageSize,
      ...(category && category !== 'all' ? { category } : {}),
      ...(search ? { search } : {}),
      ...(featured ? { is_featured: true } : {}),
      ...(onSale ? { on_sale: true } : {}),
      ...(bestseller ? { is_bestseller: true } : {}),
      ...(ordering ? { ordering } : {}),
    };

    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.CATALOG.PRODUCTS, { params });
        return adaptPaginatedResponse(response.data, adaptProduct);
      },
      () => filterMockProducts(filters)
    );
  },

  async getProductBySlug(slug) {
    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.CATALOG.PRODUCT_DETAIL(slug));
        return adaptProduct(response.data);
      },
      () => {
        const adapted = adaptPaginatedResponse(mockProducts, adaptProduct);
        return (
          adapted.items.find(
            (item) => item.slug === slug || String(item.id) === String(slug)
          ) || null
        );
      }
    );
  },

  async getCategories() {
    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.CATALOG.CATEGORIES);
        const adapted = adaptPaginatedResponse(response.data, adaptCategory);
        return adapted.items.filter((cat) => cat.isActive);
      },
      () => {
        const adapted = adaptPaginatedResponse(mockCategories, adaptCategory);
        return adapted.items.filter((cat) => cat.isActive);
      }
    );
  },
};

export default productService;
