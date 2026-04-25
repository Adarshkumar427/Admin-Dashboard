import React, { useState, useEffect } from 'react';
import { User, Lock, Globe, Moon, Sun } from 'lucide-react';

const Settings = () => {
  const [theme, setTheme] = useState('dark');
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [loginNotifications, setLoginNotifications] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme') || 'dark';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (selectedTheme) => {
    const root = document.documentElement;
    
    if (selectedTheme === 'light') {
      root.style.setProperty('--bg-dark', '#f8fafc');
      root.style.setProperty('--bg-card', 'rgba(255, 255, 255, 0.95)');
      root.style.setProperty('--bg-glass', 'rgba(0, 0, 0, 0.03)');
      root.style.setProperty('--border-glass', 'rgba(0, 0, 0, 0.08)');
      root.style.setProperty('--text-main', '#1e293b');
      root.style.setProperty('--text-muted', '#64748b');
      document.body.style.backgroundImage = 'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.08) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)';
    } else {
      root.style.setProperty('--bg-dark', '#050608');
      root.style.setProperty('--bg-card', 'rgba(18, 20, 25, 0.7)');
      root.style.setProperty('--bg-glass', 'rgba(255, 255, 255, 0.03)');
      root.style.setProperty('--border-glass', 'rgba(255, 255, 255, 0.08)');
      root.style.setProperty('--text-main', '#f8fafc');
      root.style.setProperty('--text-muted', '#94a3b8');
      document.body.style.backgroundImage = 'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.05) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)';
    }
  };

  const handleThemeChange = (selectedTheme) => {
    setTheme(selectedTheme);
    localStorage.setItem('appTheme', selectedTheme);
    applyTheme(selectedTheme);
  };

  return (
    <div className="settings-page fade-in">
      <div className="page-header">
        <h2 className="text-gradient">App Settings</h2>
      </div>

      <div className="settings-grid">
        <div className="glass-card settings-section">
          <div className="section-title">
            <User size={20} className="primary-text" />
            <h3>Profile Information</h3>
          </div>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" defaultValue="Alex Rivera" className="glass-input" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" defaultValue="alex@aura.com" className="glass-input" />
          </div>
          <button className="btn-secondary">Update Profile</button>
        </div>

        <div className="glass-card settings-section">
          <div className="section-title">
            <Lock size={20} className="secondary-text" />
            <h3>Security</h3>
          </div>
          <div className="toggle-group">
            <span>Two-Factor Authentication</span>
            <div 
              className={`toggle-switch ${twoFactorAuth ? 'active' : ''}`}
              onClick={() => setTwoFactorAuth(!twoFactorAuth)}
              style={{ cursor: 'pointer' }}
            ></div>
          </div>
          <div className="toggle-group">
            <span>Login Notifications</span>
            <div 
              className={`toggle-switch ${loginNotifications ? 'active' : ''}`}
              onClick={() => setLoginNotifications(!loginNotifications)}
              style={{ cursor: 'pointer' }}
            ></div>
          </div>
        </div>

        <div className="glass-card settings-section">
          <div className="section-title">
            <Moon size={20} className="accent-text" />
            <h3>Appearance</h3>
          </div>
          <div className="theme-options">
            <button 
              className={`theme-card ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => handleThemeChange('dark')}
            >
              <Moon size={18} />
              Dark (Default)
            </button>
            <button 
              className={`theme-card ${theme === 'light' ? 'active' : ''}`}
              onClick={() => handleThemeChange('light')}
            >
              <Sun size={18} />
              Light
            </button>
            <button 
              className={`theme-card ${theme === 'system' ? 'active' : ''}`}
              onClick={() => handleThemeChange('system')}
            >
              <Globe size={18} />
              System
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
