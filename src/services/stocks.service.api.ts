import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';

import apiClient from './api';
import type { IStock, IUpdateStockPayload } from '@/interfaces/stock.interface';

const STOCK_RESOURCE = '/stocks';

export const stockService = {
  /**
   * Get paginated current stock balances.
   */
  getAllStocks: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        stocks: IStock[];
        meta: IPaginationMeta;
      }>
    >(STOCK_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  /**
   * Get a single current stock balance.
   */
  getStockByID: async (stockId: string) => {
    const response = await apiClient.get<IApiResponse<IStock>>(
      `${STOCK_RESOURCE}/${stockId}`,
    );

    return response.data.data;
  },

  adjustStock: async (stockData: IUpdateStockPayload) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${STOCK_RESOURCE}/adjustment`,
      stockData,
    );

    return response.data.data;
  },
};

export const { getAllStocks, getStockByID, adjustStock } = stockService;
