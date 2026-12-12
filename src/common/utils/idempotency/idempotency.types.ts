export enum IdempotencyStatus {
  PENDING = 'PENDING',
}

export interface IPendingOperation<T = unknown> {
  id: string;
  idempotencyKey: string;
  operation: string;
  payload: T;
  status: IdempotencyStatus;
  created_at: string;
  attempts: number;
}

export type OperationHandler = (
  payload: unknown,
  idempotencyKey: string,
) => Promise<unknown>;

export interface ISyncResult {
  processed: number;
  remaining: number;
  failedOperationId?: string;
}
