import { Navigate } from 'react-router-dom';

import { useAuth } from '@/services/auth/hooks/useAuth';
import { getDefaultRoute } from '@/services/auth/utils/getDefaultRoute';

export const IndexRedirect = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={getDefaultRoute(user)} replace />;
};
