import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { AdminLayout } from './components/Layout/AdminLayout';
import { DashboardHome } from './pages/Dashboard/DashboardHome';
import { UserList } from './pages/Users/UserList';
import { StoreKeeperLayout } from './components/Layout/StoreKeeperLayout';
import { StoreKeeperDashboard } from './pages/Dashboard/StoreKeeperDashboard';
import { GoodsReceiptList } from './pages/Inventory/GoodsReceiptList';
import { CreateGoodsReceipt } from './pages/Inventory/CreateGoodsReceipt';
import { ViewGoodsReceipt } from './pages/Inventory/ViewGoodsReceipt';
import { InventoryListPage } from './pages/Inventory/InventoryListPage';
import { StockRegisterPage } from './pages/Inventory/StockRegisterPage';
import { AssetRegisterPage } from './pages/Assets/AssetRegisterPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { Profile } from './pages/Profile';

const RootRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return <Navigate to={user.role === 'SUPER_ADMIN' ? '/dashboard' : '/store/dashboard'} />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<RootRedirect />} />
            
            <Route element={<ProtectedRoute allowedRole="SUPER_ADMIN" />}>
              <Route element={<AdminLayout />}>
                <Route path="/dashboard" element={<DashboardHome />} />
                <Route path="/users" element={<UserList />} />
                <Route path="/assets" element={<AssetRegisterPage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRole="STORE_KEEPER" />}>
              <Route element={<StoreKeeperLayout />}>
                <Route path="/store/dashboard" element={<StoreKeeperDashboard />} />
                
                {/* Procurement */}
                <Route path="/store/procurement/pr/create" element={<PlaceholderPage title="Create Purchase Requisition" />} />
                <Route path="/store/procurement/pr/list" element={<PlaceholderPage title="My Purchase Requests" />} />
                <Route path="/store/procurement/po/list" element={<PlaceholderPage title="Purchase Orders" />} />
                <Route path="/store/goods-receipt" element={<GoodsReceiptList />} />
                <Route path="/store/goods-receipt/create" element={<CreateGoodsReceipt />} />
                <Route path="/store/goods-receipt/:id" element={<ViewGoodsReceipt />} />

                {/* Inventory */}
                <Route path="/store/inventory/items" element={<InventoryListPage />} />
                <Route path="/store/stock-register" element={<StockRegisterPage />} />
                <Route path="/store/inventory/adjustment" element={<PlaceholderPage title="Stock Adjustment" />} />
                <Route path="/store/inventory/verification" element={<PlaceholderPage title="Stock Verification" />} />

                {/* Assets */}
                <Route path="/store/assets/register" element={<AssetRegisterPage />} />
                <Route path="/store/assets/assignment" element={<PlaceholderPage title="Asset Assignment" />} />
                <Route path="/store/assets/transfer" element={<PlaceholderPage title="Asset Transfer" />} />
                <Route path="/store/assets/return" element={<PlaceholderPage title="Asset Return" />} />
                <Route path="/store/assets/disposal" element={<PlaceholderPage title="Asset Disposal" />} />

                {/* Issue Management */}
                <Route path="/store/issue-material" element={<PlaceholderPage title="Material Issue" />} />
                <Route path="/store/material-return" element={<PlaceholderPage title="Material Return" />} />
                <Route path="/store/issue-history" element={<PlaceholderPage title="Issue History" />} />

                {/* Repair Management */}
                <Route path="/store/repair/under-repair" element={<PlaceholderPage title="Under Repair" />} />
                <Route path="/store/repair/history" element={<PlaceholderPage title="Repair History" />} />
                <Route path="/store/repair/vendor-tracking" element={<PlaceholderPage title="Vendor Repair Tracking" />} />

                {/* Vendors */}
                <Route path="/store/vendors/directory" element={<PlaceholderPage title="Vendor Directory" />} />
                <Route path="/store/vendors/amc" element={<PlaceholderPage title="AMC Contracts" />} />
                <Route path="/store/vendors/warranty" element={<PlaceholderPage title="Warranty Tracker" />} />

                {/* Reports */}
                <Route path="/store/reports/inventory" element={<PlaceholderPage title="Inventory Report" />} />
                <Route path="/store/reports/asset" element={<PlaceholderPage title="Asset Report" />} />
                <Route path="/store/reports/grn" element={<PlaceholderPage title="GRN Report" />} />
                <Route path="/store/reports/issue" element={<PlaceholderPage title="Issue Report" />} />
                <Route path="/store/reports/stock-ledger" element={<PlaceholderPage title="Stock Ledger Report" />} />
                <Route path="/store/reports/repair" element={<PlaceholderPage title="Repair Report" />} />

                {/* Alerts */}
                <Route path="/store/alerts/low-stock" element={<PlaceholderPage title="Low Stock Alerts" />} />
                <Route path="/store/alerts/warranty-expiry" element={<PlaceholderPage title="Warranty Expiry Alerts" />} />
                <Route path="/store/alerts/amc-due" element={<PlaceholderPage title="AMC Due Alerts" />} />
                <Route path="/store/alerts/pr-status" element={<PlaceholderPage title="Purchase Request Status" />} />
                <Route path="/store/alerts/material-received" element={<PlaceholderPage title="Material Received" />} />

                <Route path="/store/settings" element={<PlaceholderPage title="Settings" />} />
                <Route path="/store/profile" element={<Profile />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
