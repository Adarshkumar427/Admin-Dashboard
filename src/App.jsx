import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import TaskBoard from './components/TaskBoard';
import Projects from './components/Projects';
import Team from './components/Team';
import Notifications from './components/Notifications';
import Settings from './components/Settings';
import Support from './components/Support';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <>
            <div className="section-header">
              <h1 className="text-gradient">Welcome back, Alex</h1>
              <p className="text-muted">Here's what's happening with your projects today.</p>
            </div>

            <div className="stats-grid">
              <StatCard title="Active Projects" value="12" growth="+2.5%" icon="Briefcase" />
              <StatCard title="Total Tasks" value="148" growth="+12%" icon="CheckCircle" />
              <StatCard title="Team Velocity" value="24.8" growth="+4.2%" icon="Zap" />
              <StatCard title="Pending Review" value="7" growth="-2" icon="Clock" />
            </div>

            <div className="board-section">
              <div className="board-header">
                <h2>Project Roadmap</h2>
                <div className="board-actions">
                  <button className="btn-primary">New Task</button>
                </div>
              </div>
              <TaskBoard searchQuery={searchQuery} />
            </div>
          </>
        );
      case 'Projects':
        return <Projects />;
      case 'Team':
        return <Team />;
      case 'Notifications':
        return <Notifications />;
      case 'Settings':
        return <Settings />;
      case 'Support':
        return <Support />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <div className="dashboard-content fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
