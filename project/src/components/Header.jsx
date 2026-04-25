import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <header className="header glass">
      <div className="search-bar glass">
        <Search size={18} className="text-muted" />
        <input 
          type="text" 
          placeholder="Search projects, tasks, or team members..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="search-shortcut">⌘K</div>
      </div>
      
      <div className="header-actions">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="user-name">Alex Rivera</span>
            <span className="user-role">Product Designer</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
