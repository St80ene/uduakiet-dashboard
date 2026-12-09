import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '@/services/auth/hooks/useAuth';
import { UserRole } from '@/enum/role';

interface RoleGuardProps {
  roles: UserRole[];
}

export const RoleGuard: React.FC<RoleGuardProps> = ({ roles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const allowed = roles.includes(user.role?.name ?? UserRole.CASHIER);

  if (!allowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};
