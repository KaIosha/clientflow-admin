import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Settings } from 'lucide-react';
import logo from '../assets/logo.png';
import '../styles/Sidebar.css';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ collapsed, mobileOpen, onClose }) => {
  const navigate = useNavigate();
  const handleNavigate = (path) => {
    onClose();
    navigate(path);
  };
  return (
    <aside
      className={`sidebar ${collapsed ? 'collapsed' : ''} ${
        mobileOpen ? 'open' : ''
      }`}
    >
      <div className="sidebar-header" onClick={() => handleNavigate('/')}>
        <img src={logo} alt="ClientFlow Logo" className="sidebar-logo" />
        <h2 className="sidebar-title">ClientFlow</h2>
      </div>

      <nav className="sidebar-nav">
        <span className="sidebar-menu">Menu</span>
        <ul>
          <li>
            <NavLink to="/" end onClick={onClose}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/customers" end onClick={onClose}>
              <Users size={18} />
              <span>Customers</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/customers/new" onClick={onClose}>
              <UserPlus size={18} />
              <span>Add Customer</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" onClick={onClose}>
              <Settings size={18} />
              <span>Settings</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-user" onClick={() => handleNavigate('/settings')}>
        <div className="sidebar-avatar">Y</div>
        <div className="sidebar-user-info">
          <span className="sidebar-username">Youssef</span>
          <span className="sidebar-userrole">Sales Manager</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
