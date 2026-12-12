import { UserPermission } from '@/enum/user_permission.enum';
import type { UserRole } from '@/enum/role';

export interface UserAccess {
  role?: {
    name: UserRole;
    rolePermissions?: {
      permission: {
        name: string;
      };
    }[];
  };
}

export const getUserPermissions = (
  user?: UserAccess | null,
): Set<UserPermission> => {
  return new Set(
    user?.role?.rolePermissions?.map(
      ({ permission }) => permission.name as UserPermission,
    ) ?? [],
  );
};

export const hasPermission = (
  permissions: Set<UserPermission>,
  required: UserPermission[],
  mode: 'all' | 'any' = 'all',
): boolean => {
  if (!required.length) return true;

  return mode === 'any'
    ? required.some((permission) => permissions.has(permission))
    : required.every((permission) => permissions.has(permission));
};
