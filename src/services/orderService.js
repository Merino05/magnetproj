import { STORAGE_KEYS } from '../config/constants';
import { ENDPOINTS } from '../config/endpoints';
import { mockOrders } from '../data/mockOrders';
import { deliveryMethods } from '../data/sizeGuideData';
import { adaptPaginatedResponse, camelToSnake, snakeToCamel } from '../utils/caseConverter';
import { apiClient } from './apiClient';
import { withStaticFallback } from './fallbackHelper';

function getLocalSavedOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalOrder(order) {
  try {
    const existing = getLocalSavedOrders();
    localStorage.setItem(STORAGE_KEYS.SAVED_ORDERS, JSON.stringify([order, ...existing]));
  } catch {
    // ignore storage errors
  }
}

export const orderService = {
  async getDeliveryMethods() {
    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.ORDERS.DELIVERY_METHODS);
        const adapted = adaptPaginatedResponse(response.data, snakeToCamel);
        return adapted.items;
      },
      () => deliveryMethods,
      { allowNotFoundFallback: true }
    );
  },

  async getMyOrders() {
    return withStaticFallback(
      async () => {
        const response = await apiClient.get(ENDPOINTS.ORDERS.LIST);
        return adaptPaginatedResponse(response.data, snakeToCamel);
      },
      () => {
        const adapted = adaptPaginatedResponse(mockOrders, snakeToCamel);
        const localOrders = getLocalSavedOrders();
        return {
          ...adapted,
          count: adapted.count + localOrders.length,
          items: [...localOrders, ...adapted.items],
        };
      }
    );
  },

  async createOrder(payload) {
    return withStaticFallback(
      async () => {
        const response = await apiClient.post(ENDPOINTS.ORDERS.CREATE, camelToSnake(payload));
        return snakeToCamel(response.data);
      },
      () => {
        const newOrder = {
          id: `GM-${Math.floor(1050 + Math.random() * 8900)}`,
          status: 'confirmed',
          statusLabel: 'تأیید شده — در حال آماده‌سازی',
          createdAt: new Date().toISOString(),
          totalAmount: payload.totalAmount,
          deliveryMethodTitle: payload.deliveryMethodTitle,
          trackingCode: `TRK-${Math.floor(100000 + Math.random() * 900000)}`,
          recipientName: payload.fullName,
          address: `${payload.province}، ${payload.city}، ${payload.address}`,
          items: payload.items,
        };
        saveLocalOrder(newOrder);
        return newOrder;
      }
    );
  },
};

export default orderService;
