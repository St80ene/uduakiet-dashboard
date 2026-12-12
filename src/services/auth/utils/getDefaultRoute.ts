import { UserPermission as P } from '@/enum/user_permission.enum';
import type { UserAccess } from '@/services/auth/utils/permission.utils';
import { getUserPermissions } from '@/services/auth/utils/permission.utils';

const DEFAULT_ROUTES = [
  { path: '/dashboard', permission: P.DASHBOARD_VIEW },
  { path: '/sales', permission: P.SALE_READ },
  { path: '/products', permission: P.PRODUCT_READ },
  { path: '/stocks', permission: P.STOCK_READ },
  { path: '/purchase-orders', permission: P.PURCHASE_READ },
  { path: '/reports', permission: P.REPORT_VIEW },
  { path: '/customers', permission: P.CUSTOMER_READ },
];

export const getDefaultRoute = (user?: UserAccess | null): string => {
  const permissions = getUserPermissions(user);

  return (
    DEFAULT_ROUTES.find(({ permission }) => permissions.has(permission))
      ?.path ?? '/unauthorized'
  );
};
