import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';

import apiClient from './api';
import type {
  CategoryFormData,
  ICategory,
} from '@/interfaces/category.interface';

const CATEGORIES_RESOURCE = '/categories';

export const categoryService = {
  getAllCategories: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        categories: ICategory[];
        meta: IPaginationMeta;
      }>
    >(CATEGORIES_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  getCategoryByID: async (categoryId: string) => {
    const response = await apiClient.get<IApiResponse<ICategory>>(
      `${CATEGORIES_RESOURCE}/${categoryId}`,
    );

    return response.data.data;
  },

  createCategory: async (categoryData: CategoryFormData) => {
    const response = await apiClient.post<IApiResponse<void>>(
      CATEGORIES_RESOURCE,
      categoryData,
    );

    return response.data.data;
  },

  updateCategory: async (
    categoryId: string,
    categoryData: CategoryFormData,
  ) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${CATEGORIES_RESOURCE}/${categoryId}`,
      categoryData,
    );

    return response.data.data;
  },

  // removeCategory: async (categoryId: string) => {
  //   const response = await apiClient.delete<IApiResponse<null>>(
  //     `${CATEGORIES_RESOURCE}/${categoryId}`,
  //   );

  //   return response.data;
  // },
};

export const {
  getAllCategories,
  getCategoryByID,
  createCategory,
  updateCategory,
  // removeCategory,
} = categoryService;
