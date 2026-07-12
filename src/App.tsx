import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { AdminLayout } from './components/Layout/AdminLayout';
import { DashboardHome } from './pages/Dashboard/DashboardHome';
import { UserList } from './pages/Users/UserList';
import { StoreKeeperLayout } from './components/Layout/StoreKeeperLayout';
import { StoreKeeperDashboard } from './pages/Dashboard/StoreKeeperDashboard';
import { InventoryDashboard } from './pages/Inventory/InventoryDashboard';
import { ItemCategoryPage } from './pages/Inventory/ItemCategoryPage';
import { UnitMasterPage } from './pages/Inventory/UnitMasterPage';
import { GoodsReceiptList } from './pages/Inventory/GoodsReceiptList';
import { CreateGoodsReceipt } from './pages/Inventory/CreateGoodsReceipt';
import { ViewGoodsReceipt } from './pages/Inventory/ViewGoodsReceipt';
import { InventoryListPage } from './pages/Inventory/InventoryListPage';
import { StockRegisterPage } from './pages/Inventory/StockRegisterPage';
import { AssetRegisterPage } from './pages/Assets/AssetRegisterPage';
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
                <Route path="/store/inventory/dashboard" element={<InventoryDashboard />} />
                <Route path="/store/inventory/categories" element={<ItemCategoryPage />} />
                <Route path="/store/inventory/units" element={<UnitMasterPage />} />
                <Route path="/store/inventory/items" element={<InventoryListPage />} />
                <Route path="/store/stock-register" element={<StockRegisterPage />} />
                <Route path="/store/goods-receipt" element={<GoodsReceiptList />} />
                <Route path="/store/goods-receipt/create" element={<CreateGoodsReceipt />} />
                <Route path="/store/goods-receipt/:id" element={<ViewGoodsReceipt />} />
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
