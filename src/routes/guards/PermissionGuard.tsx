import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '@/services/auth/hooks/useAuth';
import {
  getUserPermissions,
  hasPermission,
} from '@/services/auth/utils/permission.utils';
import { UserPermission } from '@/enum/user_permission.enum';

interface PermissionGuardProps {
  permissions?: UserPermission[];
  mode?: 'all' | 'any';
}

export const PermissionGuard = ({
  permissions = [],
  mode = 'all',
}: PermissionGuardProps) => {
  const { user, isLoading } = useAuth();

  // Wait for authentication restoration
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Authentication is handled separately
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userPermissions = getUserPermissions(user);

  const allowed = hasPermission(userPermissions, permissions, mode);

  if (!allowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};
