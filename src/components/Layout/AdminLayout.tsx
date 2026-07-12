import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="d-flex min-vh-100">
      <nav className="bg-dark text-white p-3" style={{ width: '250px' }}>
        <h4 className="mb-4">CMS Admin</h4>
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item mb-1">
            <NavLink to="/dashboard" className="nav-link text-white">Dashboard</NavLink>
          </li>
          
          <hr className="text-secondary my-2" />
          
          <h6 className="text-uppercase text-muted px-3 mt-3 mb-2" style={{ fontSize: '0.75rem', letterSpacing: '0.05rem' }}>User Management</h6>
          <li className="nav-item"><NavLink to="/users" className="nav-link text-white">User Management</NavLink></li>
          
          <h6 className="text-uppercase text-muted px-3 mt-4 mb-2" style={{ fontSize: '0.75rem', letterSpacing: '0.05rem' }}>Asset Management</h6>
          <li className="nav-item"><NavLink to="/assets" className="nav-link text-white">Asset Management</NavLink></li>
        </ul>
        <button className="btn btn-danger w-100 mt-4" onClick={handleLogout}>Logout</button>
      </nav>
      <main className="flex-grow-1 p-4 bg-light">
        <Outlet />
      </main>
    </div>
  );
};
