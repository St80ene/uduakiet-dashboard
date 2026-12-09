import {
  IdempotencyStatus,
  type IPendingOperation,
  type ISyncResult,
  type OperationHandler,
} from './idempotency.types';

const DB_NAME = 'uduakiet_offline_db';
const DB_VERSION = 1;
const STORE_NAME = 'pending_operations';

const API_HEADER = 'Idempotency-Key';

const generateIdempotencyKey = (): string => {
  return crypto.randomUUID();
};

/**
 * IndexedDB connection manager.
 */
let db_promise: Promise<IDBDatabase> | null = null;

const openDatabase = (): Promise<IDBDatabase> => {
  if (db_promise) return db_promise;

  db_promise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
        });

        store.createIndex('operation', 'operation', {
          unique: false,
        });

        store.createIndex('created_at', 'created_at', {
          unique: false,
        });
      }
    };

    request.onsuccess = () => {
      const db = request.result;

      db.onversionchange = () => {
        db.close();
        db_promise = null;
      };

      resolve(db);
    };

    request.onerror = () => {
      db_promise = null;
      reject(request.error);
    };

    request.onblocked = () => {
      db_promise = null;
      reject(new Error('IndexedDB upgrade is blocked.'));
    };
  });

  return db_promise;
};

/**
 * Create a new operation and persist it before submission.
 */
export const createPendingOperation = async <T>(
  operation: string,
  payload: T,
): Promise<IPendingOperation<T>> => {
  const idempotencyKey: string = generateIdempotencyKey();

  const record: IPendingOperation<T> = {
    id: idempotencyKey,
    idempotencyKey,
    operation,
    payload,
    status: IdempotencyStatus.PENDING,
    created_at: new Date().toISOString(),
    attempts: 0,
  };

  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction: IDBTransaction = db.transaction(STORE_NAME, 'readwrite');

    transaction.objectStore(STORE_NAME).add(record);

    transaction.oncomplete = () => resolve(record);

    transaction.onerror = () => reject(transaction.error);

    transaction.onabort = () => reject(transaction.error);
  });
};

/**
 * Retrieve a specific pending operation.
 */
export const getPendingOperation = async <T = unknown>(
  id: string,
): Promise<IPendingOperation<T> | null> => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');

    const request = transaction.objectStore(STORE_NAME).get(id);

    request.onsuccess = () => resolve(request.result ?? null);

    request.onerror = () => reject(request.error);
  });
};

/**
 * Retrieve all pending operations in creation order.
 */
export const getAllPendingOperations = async <T = unknown>(): Promise<
  IPendingOperation<T>[]
> => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');

    const request = transaction
      .objectStore(STORE_NAME)
      .index('created_at')
      .getAll();

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => reject(request.error);
  });
};

/**
 * Delete an operation after confirmed backend success.
 */
export const completePendingOperation = async (id: string): Promise<void> => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');

    transaction.objectStore(STORE_NAME).delete(id);

    transaction.oncomplete = () => resolve();

    transaction.onerror = () => reject(transaction.error);

    transaction.onabort = () => reject(transaction.error);
  });
};

/**
 * Increment the attempt count.
 */
const incrementAttempts = async (id: string): Promise<void> => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');

    const store = transaction.objectStore(STORE_NAME);

    const request = store.get(id);

    request.onsuccess = () => {
      const operation = request.result;

      if (!operation) return;

      operation.attempts += 1;

      store.put(operation);
    };

    transaction.oncomplete = () => resolve();

    transaction.onerror = () => reject(transaction.error);

    transaction.onabort = () => reject(transaction.error);
  });
};

/**
 * Return the idempotency request header.
 */
export const getIdempotencyHeaders = (
  idempotencyKey: string,
): Record<string, string> => ({
  [API_HEADER]: idempotencyKey,
});

/**
 * Submit an existing pending operation.
 *
 * The original key and payload are reused.
 */
export const submitPendingOperation = async (
  id: string,
  handler: OperationHandler,
): Promise<unknown> => {
  const operation = await getPendingOperation(id);

  if (!operation) {
    throw new Error('Pending operation not found.');
  }

  await incrementAttempts(id);

  const response = await handler(operation.payload, operation.idempotencyKey);

  await completePendingOperation(id);

  return response;
};

/**
 * Check browser connectivity.
 *
 * This is a connectivity hint, not proof that the API is reachable.
 */
export const isOnline = (): boolean => {
  return navigator.onLine;
};

/**
 * Register an online/offline listener.
 */
export const subscribeToConnectivity = (
  callback: (online: boolean) => void,
): (() => void) => {
  const handleOnline = () => callback(true);

  const handleOffline = () => callback(false);

  window.addEventListener('online', handleOnline);

  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);

    window.removeEventListener('offline', handleOffline);
  };
};

/**
 * Register handlers for supported operations.
 */
const operationHandlers = new Map<string, OperationHandler>();

export const registerOperationHandler = (
  operation: string,
  handler: OperationHandler,
): void => {
  operationHandlers.set(operation, handler);
};

/**
 * Synchronize pending operations sequentially.
 *
 * Stops at the first failure to preserve operation order.
 */
let sync_promise: Promise<ISyncResult> | null = null;

export const synchronizePendingOperations = async (): Promise<ISyncResult> => {
  if (sync_promise) return sync_promise;

  if (!isOnline()) {
    const pending = await getAllPendingOperations();

    return {
      processed: 0,
      remaining: pending.length,
    };
  }

  sync_promise = (async () => {
    let processed = 0;

    const operations = await getAllPendingOperations();

    for (const operation of operations) {
      if (!isOnline()) break;

      const handler = operationHandlers.get(operation.operation);

      if (!handler) {
        continue;
      }

      try {
        await submitPendingOperation(operation.id, handler);

        processed += 1;
      } catch {
        // Keep the failed operation.
        // Stop to preserve queue ordering.
        return {
          processed,
          remaining: (await getAllPendingOperations()).length,
          failedOperationId: operation.id,
        };
      }
    }

    const remaining = await getAllPendingOperations();

    return {
      processed,
      remaining: remaining.length,
    };
  })();

  try {
    return await sync_promise;
  } finally {
    sync_promise = null;
  }
};
