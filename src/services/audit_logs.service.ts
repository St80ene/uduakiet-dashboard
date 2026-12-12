import type { IApiResponse, IBasePaginationParams } from '@/interfaces';

import apiClient from './api';
import type { IAuditLog } from '@/interfaces/auditlog';

const AUDIT_LOGS_RESOURCE = '/audit-logs';

export const auditLogService = {
  getAllAuditLogs: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get(AUDIT_LOGS_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  getAuditLogByID: async (auditLogId: string) => {
    const response = await apiClient.get<IApiResponse<IAuditLog>>(
      `${AUDIT_LOGS_RESOURCE}/${auditLogId}`,
    );

    return response.data.data;
  },
};

export const { getAllAuditLogs, getAuditLogByID } = auditLogService;
