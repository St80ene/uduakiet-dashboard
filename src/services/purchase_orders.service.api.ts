import type {
  IApiResponse,
  IBasePaginationParams,
  IPaginationMeta,
} from '@/interfaces';
import type {
  IPurchaseOrder,
  PurchaseOrderFormData,
} from '@/interfaces/purchase_order.interface';
import apiClient from './api';
import type { PurchaseOrderStatus } from '@/enum/purchase_order.enum';
import { getIdempotencyHeaders } from '@/common/utils/idempotency/idempotency';

export const PURCHASE_ORDERS_RESOURCE = '/purchase-orders';

interface IReasonPayload {
  reason: string | undefined;
}

interface ICancelPurchaseOrderPayload extends IReasonPayload {
  supplier_cancellation_confirmed?: boolean;
}

interface IReceivePurchaseOrderItem {
  item_id: string;
  quantity_received: number;
}

interface IReceivePurchaseOrderPayload {
  items: IReceivePurchaseOrderItem[];
}

export interface PurchaseOrderRawRow {
  id: string;
  po_number: string;
  status: PurchaseOrderStatus;
  total_estimated_cost: string;
  created_at: Date;
  supplier_name: string;
  items_count: number | string;
}

export const purchaseOrderService = {
  getAllPurchaseOrders: async (params: IBasePaginationParams = {}) => {
    const response = await apiClient.get<
      IApiResponse<{
        purchase_orders: PurchaseOrderRawRow[];
        meta: IPaginationMeta;
      }>
    >(PURCHASE_ORDERS_RESOURCE, {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.order && { order: params.order }),
      },
    });

    return response.data.data;
  },

  getPurchaseOrderByID: async (purchaseOrderId: string) => {
    const response = await apiClient.get<IApiResponse<IPurchaseOrder>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}`,
    );

    return response.data.data;
  },

  createPurchaseOrder: async (
    purchaseOrderData: PurchaseOrderFormData,
    idempotencyKey: string,
  ) => {
    const response = await apiClient.post<IApiResponse<null>>(
      PURCHASE_ORDERS_RESOURCE,
      purchaseOrderData,
      {
        headers: getIdempotencyHeaders(idempotencyKey),
      },
    );

    return response.data.data;
  },

  updatePurchaseOrder: async (
    purchaseOrderId: string,
    purchaseOrderData: PurchaseOrderFormData,
  ) => {
    const response = await apiClient.patch<IApiResponse<null>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}`,
      purchaseOrderData,
    );

    return response.data.data;
  },

  // SENT_TO_SUPPLIER -> RECEIVED
  receivePurchaseOrder: async (
    purchaseOrderId: string,
    payload: IReceivePurchaseOrderPayload,
  ) => {
    const response = await apiClient.post<IApiResponse<void>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}/receive`,
      payload,
    );

    return response.data.data;
  },

  // Only DRAFT purchase orders can be removed.
  removeDraftPurchaseOrder: async (purchaseOrderId: string) => {
    const response = await apiClient.delete<IApiResponse<null>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}`,
    );

    return response.data.data;
  },

  // DRAFT -> PENDING_APPROVAL
  submitPurchaseOrderForApproval: async (purchaseOrderId: string) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}/submit-for-approval`,
    );

    return response.data.data;
  },

  // PENDING_APPROVAL -> APPROVED
  approvePurchaseOrder: async (purchaseOrderId: string) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}/approve`,
    );

    return response.data.data;
  },

  // APPROVED -> SENT_TO_SUPPLIER
  markPurchaseOrderAsSent: async (purchaseOrderId: string) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}/mark-as-sent-to-supplier`,
    );

    return response.data.data;
  },

  // PENDING_APPROVAL -> DRAFT
  rejectPurchaseOrder: async (
    purchaseOrderId: string,
    payload: IReasonPayload,
  ) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}/reject`,
      payload,
    );

    return response.data.data;
  },

  // DRAFT / PENDING_APPROVAL / APPROVED / SENT_TO_SUPPLIER -> CANCELLED
  cancelPurchaseOrder: async (
    purchaseOrderId: string,
    payload: ICancelPurchaseOrderPayload,
  ) => {
    const response = await apiClient.patch<IApiResponse<void>>(
      `${PURCHASE_ORDERS_RESOURCE}/${purchaseOrderId}/cancel`,
      payload,
    );

    return response.data.data;
  },
};

export const {
  getAllPurchaseOrders,
  getPurchaseOrderByID,
  createPurchaseOrder,
  updatePurchaseOrder,
  submitPurchaseOrderForApproval,
  approvePurchaseOrder,
  rejectPurchaseOrder,
  markPurchaseOrderAsSent,
  cancelPurchaseOrder,
  receivePurchaseOrder,
  removeDraftPurchaseOrder,
} = purchaseOrderService;
