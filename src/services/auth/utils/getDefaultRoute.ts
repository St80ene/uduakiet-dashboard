import { UserRole } from '@/enum/role';
import { UserPermission } from '@/enum/user_permission.enum';
import type { UserAccess } from '@/services/auth/utils/permission.utils';
import { getUserPermissions } from '@/services/auth/utils/permission.utils';

const DEFAULT_ROUTES = [
  { path: '/dashboard', permission: UserPermission.DASHBOARD_VIEW },
  { path: '/sales', permission: UserPermission.SALE_READ },
  { path: '/products', permission: UserPermission.PRODUCT_READ },
  { path: '/stocks', permission: UserPermission.STOCK_READ },
  { path: '/purchase-orders', permission: UserPermission.PURCHASE_READ },
  { path: '/reports', permission: UserPermission.REPORT_VIEW },
  { path: '/customers', permission: UserPermission.CUSTOMER_READ },
];

export const getDefaultRoute = (user?: UserAccess | null): string => {
  const permissions = getUserPermissions(user);

  if (
    user?.role?.name === UserRole.MANAGER &&
    permissions.has(UserPermission.REPORT_VIEW)
  ) {
    return '/reports';
  }

  return (
    DEFAULT_ROUTES.find(({ permission }) => permissions.has(permission))
      ?.path ?? '/unauthorized'
  );
};
