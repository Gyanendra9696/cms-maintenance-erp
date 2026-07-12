import { useState, useEffect } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const StoreKeeperLayout = () => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const menuItems = [
    { name: 'Dashboard', path: '/store/dashboard', icon: 'bi-speedometer2' },
    { name: 'Procurement', icon: 'bi-cart-plus', children: [
        { name: 'Purchase Requisition', path: '/store/procurement/pr/create' },
        { name: 'My Purchase Requests', path: '/store/procurement/pr/list' },
        { name: 'Purchase Orders (View Only)', path: '/store/procurement/po/list' },
        { name: 'Goods Receipt Note (GRN)', path: '/store/goods-receipt' },
    ]},
    { name: 'Inventory', icon: 'bi-box-seam', children: [
        { name: 'Inventory', path: '/store/inventory/items' },
        { name: 'Stock Register', path: '/store/stock-register' },
        { name: 'Stock Adjustment', path: '/store/inventory/adjustment' },
        { name: 'Stock Verification', path: '/store/inventory/verification' },
    ]},
    { name: 'Asset Management', icon: 'bi-tag', children: [
        { name: 'Asset Register', path: '/store/assets/register' },
        { name: 'Asset Assignment', path: '/store/assets/assignment' },
        { name: 'Asset Transfer', path: '/store/assets/transfer' },
        { name: 'Asset Return', path: '/store/assets/return' },
        { name: 'Asset Disposal', path: '/store/assets/disposal' },
    ]},
    { name: 'Issue Management', icon: 'bi-box-arrow-up', children: [
        { name: 'Material Issue', path: '/store/issue-material' },
        { name: 'Material Return', path: '/store/material-return' },
        { name: 'Issue History', path: '/store/issue-history' },
    ]},
    { name: 'Repair Management', icon: 'bi-tools', children: [
        { name: 'Under Repair', path: '/store/repair/under-repair' },
        { name: 'Repair History', path: '/store/repair/history' },
        { name: 'Repair Outsourcing', path: '/store/repair/vendor-tracking' },
    ]},
    { name: 'Vendors', icon: 'bi-building', children: [
        { name: 'Vendor Directory (View Only)', path: '/store/vendors/directory' },
        { name: 'AMC Contracts', path: '/store/vendors/amc' },
        { name: 'Warranty Tracker', path: '/store/vendors/warranty' },
    ]},
    { name: 'Reports', icon: 'bi-bar-chart-line', children: [
        { name: 'Inventory Report', path: '/store/reports/inventory' },
        { name: 'Asset Report', path: '/store/reports/asset' },
        { name: 'GRN Report', path: '/store/reports/grn' },
        { name: 'Issue Report', path: '/store/reports/issue' },
        { name: 'Stock Ledger Report', path: '/store/reports/stock-ledger' },
        { name: 'Repair Report', path: '/store/reports/repair' },
    ]},
    { name: 'Alerts', icon: 'bi-bell', children: [
        { name: 'Low Stock', path: '/store/alerts/low-stock' },
        { name: 'Warranty Expiry', path: '/store/alerts/warranty-expiry' },
        { name: 'AMC Due', path: '/store/alerts/amc-due' },
        { name: 'Purchase Request Status', path: '/store/alerts/pr-status' },
        { name: 'Material Received', path: '/store/alerts/material-received' },
    ]},
    { name: 'Profile', path: '/store/profile', icon: 'bi-person' },
    { name: 'Settings', path: '/store/settings', icon: 'bi-gear' },
  ];

  // Auto-expand based on route
  useEffect(() => {
    const activeItem = menuItems.find(item => 
        item.children?.some(child => location.pathname.startsWith(child.path))
    );
    if (activeItem) {
        setExpandedMenu(activeItem.name);
    }
  }, [location.pathname]);

  const toggleMenu = (name: string) => {
    setExpandedMenu(expandedMenu === name ? null : name);
  };

  return (
    <div className="layout-container bg-light">
      <nav className="sidebar-container p-3 d-flex flex-column">
        <div className="mb-4 text-center text-white">
            <h4 className="m-0">CMS Software</h4>
            <small className="text-muted">Store Keeper</small>
        </div>
        <div className="card bg-secondary text-white mb-4 p-2 border-0">
            <div className="d-flex align-items-center">
                <i className="bi bi-person-circle fs-2 me-2"></i>
                <div>
                    <div className="fw-bold">{user?.id || 'User'}</div>
                    <small>{user?.role}</small>
                </div>
            </div>
            <div className="mt-2 small text-light">Campus: {user?.campus || 'Not Available'}</div>
            <div className="small text-success"><i className="bi bi-circle-fill fs-7 me-1"></i> Online</div>
        </div>
        <ul className="nav nav-pills flex-column mb-auto">
          {menuItems.map(item => (
            item.children ? (
                <li key={item.name} className="nav-item">
                    <button 
                        className={`nav-link text-white w-100 text-start ${expandedMenu === item.name ? 'active' : ''}`}
                        onClick={() => toggleMenu(item.name)}
                    >
                        <i className={`bi ${item.icon} me-2`}></i> {item.name}
                        <i className={`bi bi-chevron-${expandedMenu === item.name ? 'down' : 'right'} ms-auto float-end`}></i>
                    </button>
                    {expandedMenu === item.name && (
                        <ul className="list-unstyled ps-4 pt-1">
                            {item.children.map(child => (
                                <li key={child.path}><Link to={child.path} className={`nav-link text-white ps-2 ${location.pathname === child.path ? 'bg-secondary' : ''}`}>- {child.name}</Link></li>
                            ))}
                        </ul>
                    )}
                </li>
            ) : (
                <li key={item.path} className="nav-item">
                <Link to={item.path} className={`nav-link text-white ${location.pathname === item.path ? 'active' : ''}`}>
                    <i className={`bi ${item.icon} me-2`}></i> {item.name}
                </Link>
                </li>
            )
          ))}
        </ul>
        <button className="btn btn-outline-danger w-100 mt-4" onClick={logout}>
            <i className="bi bi-box-arrow-right me-2"></i> Logout
        </button>
      </nav>
      
      <main className="main-content-container">
        <header className="bg-white p-3 shadow-sm d-flex justify-content-between align-items-center flex-shrink-0">
            <div>
                <h5 className="m-0">Dashboard</h5>
                <small className="text-muted">Home &gt; Store Keeper &gt; Dashboard</small>
            </div>
            <div className="d-flex align-items-center gap-3">
                <i className="bi bi-bell"></i>
                <i className="bi bi-envelope"></i>
                <div className="dropdown">
                    <button className="btn btn-light dropdown-toggle d-flex align-items-center gap-2 border-0" 
                        onClick={() => setDropdownOpen(!dropdownOpen)}>
                        <i className="bi bi-person-circle fs-4"></i>
                        <div className="text-start">
                            <div className="small fw-bold">{user?.fullName || 'Not Available'}</div>
                            <div className="text-muted" style={{ fontSize: '0.7rem' }}>{user?.designation || 'Not Available'}</div>
                        </div>
                    </button>
                    {dropdownOpen && (
                        <ul className="dropdown-menu show shadow rounded-3 p-2" style={{ minWidth: '250px', display: 'block', right: 0, left: 'auto' }}>
                            <li className="px-2 py-2 border-bottom">
                                <h6 className="dropdown-header p-0 mb-2 text-dark d-flex align-items-center"><i className="bi bi-person me-2"></i>User Summary</h6>
                                <div className="small mb-1"><strong>Name:</strong> {user?.fullName || 'Not Available'}</div>
                                <div className="small mb-1"><strong>Desig:</strong> {user?.designation || 'Not Available'}</div>
                                <div className="small mb-1"><strong>Campus:</strong> {user?.campus || 'Not Available'}</div>
                                <div className="small"><strong>Role:</strong> {user?.role || 'Not Available'}</div>
                            </li>
                            <li><Link to="/store/profile" className="dropdown-item py-2" onClick={() => setDropdownOpen(false)}><i className="bi bi-person-badge me-2"></i>My Profile</Link></li>
                            <li><hr className="dropdown-divider" /></li>
                            <li><button className="dropdown-item py-2 text-danger" onClick={() => { logout(); setDropdownOpen(false); }}><i className="bi bi-box-arrow-right me-2"></i>Logout</button></li>
                        </ul>
                    )}
                </div>
            </div>
        </header>
        <div className="content-scrollable">
            <Outlet />
        </div>
        <footer className="text-center p-3 text-muted border-top bg-white flex-shrink-0">
            CMS Software v1.0 | © City Montessori School
        </footer>
      </main>
    </div>
  );
};
