import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';
import apiClient from './api';

import type {
  IStockMovement,
  StockMovementFormData,
} from '@/interfaces/stock_movements.interface';

const STOCK_MOVEMENTS_RESOURCE = '/stock-movements';

export const stockMovementService = {
  getAllStockMovements: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        stock_movements: IStockMovement[];
        meta: IPaginationMeta;
      }>
    >(STOCK_MOVEMENTS_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  getStockMovementByID: async (movementId: string) => {
    const response = await apiClient.get<IApiResponse<IStockMovement>>(
      `${STOCK_MOVEMENTS_RESOURCE}/${movementId}`,
    );

    return response.data.data;
  },

  getMovementsByStock: async (stockId: string) => {
    const response = await apiClient.get<IApiResponse<IStockMovement[]>>(
      `${STOCK_MOVEMENTS_RESOURCE}/stock/${stockId}`,
    );

    return response.data.data;
  },

  getMovementsByProduct: async (productId: string) => {
    const response = await apiClient.get<IApiResponse<IStockMovement[]>>(
      `${STOCK_MOVEMENTS_RESOURCE}/product/${productId}`,
    );

    return response.data.data;
  },

  createMovement: async (movementData: StockMovementFormData) => {
    const response = await apiClient.post<IApiResponse<IStockMovement>>(
      `${STOCK_MOVEMENTS_RESOURCE}/movement`,
      movementData,
    );

    return response.data.data;
  },

  bulkCreateMovements: async (movementData: StockMovementFormData[]) => {
    const response = await apiClient.post<IApiResponse<IStockMovement[]>>(
      `${STOCK_MOVEMENTS_RESOURCE}/movement/bulk`,
      movementData,
    );

    return response.data.data;
  },
};

export const {
  getAllStockMovements,
  getStockMovementByID,
  getMovementsByStock,
  getMovementsByProduct,
  createMovement,
  bulkCreateMovements,
} = stockMovementService;
