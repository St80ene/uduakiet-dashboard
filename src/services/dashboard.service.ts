import type {
  DashboardSection,
  StockByUnit,
} from '@/interfaces/dashboard.interface';
import apiClient from './api';
import type { IApiResponse } from '@/interfaces';

export const DASHBOARD_RESOURCE = '/dashboard';

export type WarehouseDashboardSection = DashboardSection & {
  stock_by_unit: StockByUnit[];
};

export interface DashboardResponse {
  inventory: DashboardSection;
  procurement: DashboardSection;
  warehouse: WarehouseDashboardSection;
}

export const dashboardService = {
  getDashboardMetrics: async () => {
    const response = await apiClient.get<IApiResponse<DashboardResponse>>(
      `${DASHBOARD_RESOURCE}`,
    );

    return response.data.data;
  },
};

export const { getDashboardMetrics } = dashboardService;
