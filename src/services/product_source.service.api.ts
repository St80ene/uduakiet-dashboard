import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';
import apiClient from './api';
import { PURCHASE_ORDERS_RESOURCE } from './purchase_orders.service.api';
import type { IProductSource } from '@/interfaces/product_source.interface';
import type { PurchaseOrderStatus } from '@/enum/purchase_order.enum';

const PRODUCT_SOURCE_RESOURCE = '/product-sources';

export interface IProductPurchaseHistory {
  purchase_order_id: string;
  po_number: string;
  status: PurchaseOrderStatus;
  supplier_name: string;
  store_name: string;
  quantity_requested: number;
  quantity_received: number;
  unit_cost: number;
  total_cost: number;
  purchased_at: Date;
}

export const productSourceService = {
  /**
   * Get all product sources.
   */
  getAllProductSources: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        product_sources: IProductSource[];
        meta: IPaginationMeta;
      }>
    >(PRODUCT_SOURCE_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  createProductSource: async (productSourceData: {
    product_id: string;
    supplier_id: string;
  }) => {
    const response = await apiClient.post<IApiResponse<void>>(
      PRODUCT_SOURCE_RESOURCE,
      productSourceData,
    );

    return response.data.data;
  },

  updateProductSource: async (
    productSourceId: string,
    productSourceData: {
      product_id: string;
      supplier_id: string;
    },
  ) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${PRODUCT_SOURCE_RESOURCE}/${productSourceId}`,
      productSourceData,
    );

    return response.data.data;
  },

  getProductPurchaseHistory: async (
    productId: string,
    params?: {
      page?: number;
      limit?: number;
      order?: 'ASC' | 'DESC';
      sortBy?: string;
    },
  ) => {
    const response = await apiClient.get<
      IApiResponse<{
        history: IProductPurchaseHistory[];
        meta: IPaginationMeta;
      }>
    >(`${PURCHASE_ORDERS_RESOURCE}/products/${productId}/history`, { params });

    return response.data.data;
  },
};

export const {
  getAllProductSources,
  getProductPurchaseHistory,
  createProductSource,
  updateProductSource,
} = productSourceService;
