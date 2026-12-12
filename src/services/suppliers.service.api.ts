import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';

import apiClient from './api';
import type { ISupplier } from '@/interfaces/supplier';

const SUPPLIERS_RESOURCE = '/suppliers';

export interface IUpdateSupplierPayload {
  supplierId: string;
  supplierData: { email?: string; name?: string; phone_number?: string };
}

export interface ICreateSupplierPayload {
  email?: string;
  name?: string;
  phone_number?: string;
}

export const supplierService = {
  getAllSuppliers: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        suppliers: ISupplier[];
        meta: IPaginationMeta;
      }>
    >(SUPPLIERS_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order.toUpperCase() }),
      },
    });

    return response.data.data;
  },

  getSupplierByID: async (supplierId: string) => {
    const response = await apiClient.get<IApiResponse<ISupplier>>(
      `${SUPPLIERS_RESOURCE}/${supplierId}`,
    );

    return response.data.data;
  },

  createSupplier: async (supplierData: ICreateSupplierPayload) => {
    const response = await apiClient.post<IApiResponse<void>>(
      SUPPLIERS_RESOURCE,
      supplierData,
    );

    return response.data.data;
  },

  updateSupplier: async ({
    supplierId,
    supplierData,
  }: IUpdateSupplierPayload) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${SUPPLIERS_RESOURCE}/${supplierId}`,
      supplierData,
    );

    return response.data.data;
  },

  removeSupplier: async (supplierId: string) => {
    const response = await apiClient.delete<IApiResponse<void>>(
      `${SUPPLIERS_RESOURCE}/${supplierId}`,
    );

    return response.data.data;
  },
};

export const {
  getAllSuppliers,
  getSupplierByID,
  createSupplier,
  updateSupplier,
  removeSupplier,
} = supplierService;
