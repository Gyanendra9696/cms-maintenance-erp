import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const StoreKeeperLayout = () => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/store/dashboard', icon: 'bi-speedometer2', isCollapse: false },
    { name: 'Inventory', path: '/store/inventory/items', icon: 'bi-box-seam', isCollapse: true, children: [
        { name: 'Inventory Dashboard', path: '/store/inventory/dashboard' },
        { name: 'Item Category', path: '/store/inventory/categories' },
        { name: 'Item Sub Category', path: '/store/inventory/subcategories' },
        { name: 'Unit Master', path: '/store/inventory/units' },
        { name: 'Brand Master', path: '/store/inventory/brands' },
        { name: 'Manufacturer Master', path: '/store/inventory/manufacturers' },
        { name: 'Item Master', path: '/store/inventory/items' },
        { name: 'Vendor Master', path: '/store/inventory/vendors' },
        { name: 'Storage Location', path: '/store/inventory/locations' },
    ]},
    { name: 'Goods Receipt', path: '/store/goods-receipt', icon: 'bi-truck', isCollapse: false },
    { name: 'Issue Material', path: '/store/issue-material', icon: 'bi-cart-dash', isCollapse: false },
    { name: 'Material Return', path: '/store/material-return', icon: 'bi-arrow-left-right', isCollapse: false },
    { name: 'Stock Register', path: '/store/stock-register', icon: 'bi-book', isCollapse: false },
    { name: 'Asset Management', path: '/assets', icon: 'bi-grid', isCollapse: false },
    { name: 'Stock Verification', path: '/store/stock-verification', icon: 'bi-check2-square', isCollapse: false },
    { name: 'Reports', path: '/store/reports', icon: 'bi-file-earmark-bar-graph', isCollapse: false },
    { name: 'Profile', path: '/store/profile', icon: 'bi-person', isCollapse: false },
  ];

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
            item.isCollapse ? (
                <li key={item.path} className="nav-item">
                    <Link className="nav-link text-white" to={item.path} data-bs-toggle="collapse" data-bs-target={`#${item.name.replace(/\s+/g,'')}`}>
                        <i className={`bi ${item.icon} me-2`}></i> {item.name}
                    </Link>
                    <ul className="collapse list-unstyled ps-4" id={item.name.replace(/\s+/g,'')}>
                        {item.children?.map(child => (
                            <li key={child.path}><Link to={child.path} className="nav-link text-white ps-2">- {child.name}</Link></li>
                        ))}
                    </ul>
                </li>
            ) : (
                <li key={item.path} className="nav-item">
                <Link to={item.path} className="nav-link text-white">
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
