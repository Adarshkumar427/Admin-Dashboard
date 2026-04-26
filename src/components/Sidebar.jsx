import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  Users, 
  Settings, 
  Bell, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Projects', icon: Layers },
    { name: 'Team', icon: Users },
    { name: 'Notifications', icon: Bell },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <aside className="sidebar glass">
      <div className="logo-section">
        <div className="logo-icon"></div>
        <span className="logo-text">Aura</span>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
            onClick={() => setActiveTab(item.name)}
          >
            <item.icon size={20} />
            <span className="nav-label">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item secondary">
          <HelpCircle size={20} />
          <span className="nav-label">Support</span>
        </button>
        <button className="nav-item logout">
          <LogOut size={20} />
          <span className="nav-label">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
