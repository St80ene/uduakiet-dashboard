import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';

import apiClient from './api';
import type { IStore } from '@/interfaces/store.interface';

const STORES_RESOURCE = '/stores';

export const storeService = {
  getAllStores: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        stores: IStore[];
        meta: IPaginationMeta;
      }>
    >(STORES_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  getStoreByID: async (storeId: string) => {
    const response = await apiClient.get<IApiResponse<IStore>>(
      `${STORES_RESOURCE}/${storeId}`,
    );

    return response.data.data;
  },

  createStore: async (storeData: FormData) => {
    const response = await apiClient.post<IApiResponse<IStore>>(
      STORES_RESOURCE,
      storeData,
    );

    return response.data.data;
  },

  updateStore: async (storeId: string, storeData: FormData) => {
    const response = await apiClient.patch<IApiResponse<IStore>>(
      `${STORES_RESOURCE}/${storeId}`,
      storeData,
    );

    return response.data.data;
  },

  removeStore: async (storeId: string) => {
    const response = await apiClient.delete<IApiResponse<null>>(
      `${STORES_RESOURCE}/${storeId}`,
    );

    return response.data.data;
  },
};

export const {
  getAllStores,
  getStoreByID,
  createStore,
  updateStore,
  removeStore,
} = storeService;
