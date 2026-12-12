import {
  isOnline,
  subscribeToConnectivity,
} from '@/common/utils/idempotency/idempotency';
import { useEffect, useState } from 'react';

export const useNetworkStatus = () => {
  const [online, setOnline] = useState(isOnline);

  useEffect(() => {
    return subscribeToConnectivity(setOnline);
  }, []);

  return {
    isOnline: online,
    isOffline: !online,
  };
};
