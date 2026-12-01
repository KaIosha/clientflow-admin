import { Search, Bell, PanelLeft } from "lucide-react";
import {useNavigate} from "react-router-dom";
import "../styles/Header.css";
const Header = ({ title, searchTerm, onSearchChange, onToggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left">
        <button
          className="icon-btn sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <PanelLeft size={18} />
        </button>
        <h1 className="header-title">{title}</h1>
      </div>

      <div className="header-right">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm || ""}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <button className="icon-btn" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="user-profile">
          <div className="user-avatar" onClick={()=>navigate('/settings')}>Y</div>
          
        </div>
      </div>
    </header>
  );
};

export default Header;
