import { PAGINATION_DEFAULTS } from '../config/constants';
import { ENDPOINTS } from '../config/endpoints';
import { mockBlogs } from '../data/mockBlogs';
import { adaptBlogPost, adaptPaginatedResponse } from '../utils/caseConverter';
import { apiClient } from './apiClient';
import { withStaticFallback } from './fallbackHelper';

function filterMockBlogs(filters = {}) {
  const { category, search, page = 1, pageSize = PAGINATION_DEFAULTS.PAGE_SIZE } = filters;
  const adapted = adaptPaginatedResponse(mockBlogs, adaptBlogPost);
  let items = adapted.items;

  if (category && category !== 'all') {
    items = items.filter((post) => post.categorySlug === category);
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
    );
  }

  const totalCount = items.length;
  const start = (page - 1) * pageSize;
  return {
    count: totalCount,
    next: start + pageSize < totalCount ? `?page=${page + 1}` : null,
    previous: page > 1 ? `?page=${page - 1}` : null,
    items: items.slice(start, start + pageSize),
  };
}

export const blogService = {
  async getBlogs(filters = {}) {
    const { page = 1, pageSize = 9, category, search } = filters;
    const params = {
      page,
      page_size: pageSize,
      ...(category && category !== 'all' ? { category } : {}),
      ...(search ? { search } : {}),
    };

    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.BLOGS.LIST, { params });
        return adaptPaginatedResponse(response.data, adaptBlogPost);
      },
      () => filterMockBlogs(filters)
    );
  },

  async getBlogBySlug(slug) {
    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.BLOGS.DETAIL(slug));
        return adaptBlogPost(response.data);
      },
      () => {
        const adapted = adaptPaginatedResponse(mockBlogs, adaptBlogPost);
        return adapted.items.find((post) => post.slug === slug) || null;
      }
    );
  },
};

export default blogService;
