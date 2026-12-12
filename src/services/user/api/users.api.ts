import type { IApiResponse, IBasePaginationParams } from '@/interfaces';

import apiClient from '@/services/api';

export interface CreateUserPayload {
  first_name: string;
  last_name: string;
  email: string;
  role_id: string;
  password: string;
}

export interface UpdateUserPayload {
  first_name?: string;
  last_name?: string;
  email?: string;
  role_id?: string;
  profile_picture?: File | null;
  phone_number?: string | null;
}

export interface ChangeUserRolePayload {
  role_id: string;
}

export const usersService = {
  /**
   * Get all users
   */
  getAll: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get('/users', { params }); // Debug log
    return response.data.data;
  },

  /**
   * Get a single user
   */
  getById: async (id: string) => {
    const response = await apiClient.get(`/users/${id}`);

    return response.data.data;
  },

  /**
   * Create a user
   */
  create: async (payload: CreateUserPayload): Promise<IApiResponse<null>> => {
    const response = await apiClient.post<IApiResponse<null>>(
      '/users',
      payload,
    );

    return response.data;
  },

  /**
   * Update a user
   */
  update: async (
    id: string,
    payload: FormData,
  ): Promise<IApiResponse<null>> => {
    const response = await apiClient.patch<IApiResponse<null>>(
      `/users/${id}`,
      payload,
    );

    return response.data;
  },

  /**
   * Change user's role
   */
  changeRole: async (
    id: string,
    payload: ChangeUserRolePayload,
  ): Promise<IApiResponse<void>> => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `/users/${id}/role`,
      payload,
    );

    return response.data;
  },
};

export const { getAll, getById, create, update, changeRole } = usersService;
