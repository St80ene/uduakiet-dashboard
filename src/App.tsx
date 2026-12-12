import { BrowserRouter, Route, Routes } from 'react-router-dom';

// Layout & Common
import AppLayout from './layouts/AppLayout';
import { SplashScreen } from './common/SplashScreen';
import { useAuth } from './services/auth/hooks/useAuth';

// Enums
import { UserPermission as P } from './enum/user_permission.enum';
import { UserRole } from './enum/role';

// Authentication & Route Guards
import Login from './components/Auth/Login';
import { ProtectedRoute } from './components/Auth/ProtectedRoute';
import { PermissionGuard } from './components/Auth/PermissionsGuard';
import { IndexRedirect } from './components/Auth/IndexRedirect';

// Settings
import { UserProfilePage } from './components/Settings/UserProfilePage';
import Settings from './components/Settings/Business/Settings';

// Overview
import { Dashboard } from './components/Dashboard';
import { ReportsPage } from './components/Reports';
import { FeedPage } from './pages/FeedPage';
import { PublishPage } from './pages/PublishPage';

// Inventory & Stocks
import { Products } from './components/Products';
import ProductDetails from './components/Products/ProductDetails';
import { StocksPage } from './components/Stocks';
import { StockDetailPage } from './components/Stocks/StockContextDetails';
import CategoriesPage from './components/Categories';
import { StockMovementsPage } from './components/StockMovements';

// Procurement
import { PurchaseOrdersPage } from './components/PurchaseOrders';
import { PurchaseOrderDetailPage } from './components/PurchaseOrders/PurchaseOrderDetailPage';
import { SuppliersPage } from './components/Suppliers';
import { ProductSources } from './components/ProductSources';

// Administration
import StoresPage from './components/Stores';
import { UsersPage } from './components/Users';
import { AuditLogsPage } from './components/AuditLogs';
import { NotFoundPage } from './common/Error/NotFoundPage';
import { UnauthorizedPage } from './common/Error/UnauthorizedPage';
import { RoleGuard } from './routes/guards/RoleGuard';

export default function App() {
  const { isInitializing, isLoading } = useAuth();

  if (isInitializing || isLoading) {
    return <SplashScreen />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Authenticated Routes */}
        <Route element={<ProtectedRoute />}>
          {/* Unauthorized - authenticated but insufficient permissions */}
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Main Application Layout */}
          <Route element={<AppLayout />}>
            {/* Default Landing Page */}
            <Route path="/" element={<IndexRedirect />} />

            {/* Overview */}
            <Route
              element={<PermissionGuard permissions={[P.DASHBOARD_VIEW]} />}
            >
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>

            <Route element={<PermissionGuard permissions={[P.REPORT_VIEW]} />}>
              <Route path="/reports" element={<ReportsPage />} />
            </Route>

            {/* Notice Board */}
            <Route path="/notices/feeds" element={<FeedPage searchTerm="" />} />

            <Route element={<RoleGuard roles={[UserRole.SUPER_ADMIN]} />}>
              <Route path="/notices/publish" element={<PublishPage />} />
            </Route>

            {/* Inventory - Products */}
            <Route element={<PermissionGuard permissions={[P.PRODUCT_READ]} />}>
              <Route path="/products" element={<Products />} />

              <Route path="/products/:productId" element={<ProductDetails />} />
            </Route>

            {/* Inventory - Stocks */}
            <Route element={<PermissionGuard permissions={[P.STOCK_READ]} />}>
              <Route path="/stocks" element={<StocksPage />} />

              <Route path="/stocks/:stockId" element={<StockDetailPage />} />
            </Route>

            <Route
              element={<PermissionGuard permissions={[P.CATEGORY_READ]} />}
            >
              <Route path="/categories" element={<CategoriesPage />} />
            </Route>

            <Route
              element={
                <PermissionGuard permissions={[P.STOCK_MOVEMENT_READ]} />
              }
            >
              <Route path="/stock-movements" element={<StockMovementsPage />} />
            </Route>

            {/* Procurement - Purchase Orders */}
            <Route
              element={<PermissionGuard permissions={[P.PURCHASE_READ]} />}
            >
              <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />

              <Route
                path="/purchase-orders/:poId"
                element={<PurchaseOrderDetailPage />}
              />
            </Route>

            <Route
              element={<PermissionGuard permissions={[P.SUPPLIER_READ]} />}
            >
              <Route path="/suppliers" element={<SuppliersPage />} />
            </Route>

            <Route
              element={
                <PermissionGuard permissions={[P.PRODUCT_SOURCE_READ]} />
              }
            >
              <Route path="/product-sources" element={<ProductSources />} />
            </Route>

            {/* Administration */}
            <Route element={<PermissionGuard permissions={[P.STORE_READ]} />}>
              <Route path="/stores" element={<StoresPage />} />
            </Route>

            <Route
              element={
                <PermissionGuard
                  permissions={[P.USER_READ, P.ROLE_READ]}
                  mode="any"
                />
              }
            >
              <Route path="/users" element={<UsersPage />} />
            </Route>

            <Route
              element={<PermissionGuard permissions={[P.AUDIT_LOG_READ]} />}
            >
              <Route path="/audit-logs" element={<AuditLogsPage />} />
            </Route>

            {/* Business Settings */}
            <Route
              element={
                <PermissionGuard permissions={[P.BUSINESS_SETTINGS_READ]} />
              }
            >
              <Route path="/settings/business" element={<Settings />} />
            </Route>

            {/* Personal Profile - all authenticated users */}
            <Route path="/settings/profile" element={<UserProfilePage />} />

            {/* Unknown authenticated routes */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>

        {/* Unknown public routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
