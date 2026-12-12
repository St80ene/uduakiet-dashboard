import { useEffect } from 'react';
import {
  synchronizePendingOperations,
  subscribeToConnectivity,
} from './idempotency/idempotency';

export const OfflineSyncManager = () => {
  useEffect(() => {
    const synchronize = () => {
      void synchronizePendingOperations();
    };

    const unsubscribe = subscribeToConnectivity((online) => {
      if (online) {
        synchronize();
      }
    });

    // Recover operations left pending after a refresh.
    if (navigator.onLine) {
      synchronize();
    }

    return unsubscribe;
  }, []);

  return null;
};
