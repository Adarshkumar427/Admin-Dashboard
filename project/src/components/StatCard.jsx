import React from 'react';
import * as Icons from 'lucide-react';

const StatCard = ({ title, value, growth, icon }) => {
  const IconComponent = Icons[icon];

  return (
    <div className="glass-card stat-card">
      <div className="stat-header">
        <div className="stat-icon-wrapper">
          <IconComponent size={20} className="primary-text" />
        </div>
        <span className={`stat-growth ${growth.startsWith('+') ? 'positive' : 'negative'}`}>
          {growth}
        </span>
      </div>
      <div className="stat-body">
        <span className="stat-value">{value}</span>
        <span className="stat-title text-muted">{title}</span>
      </div>
      <div className="stat-footer">
        <div className="mini-chart">
          {/* Simulated mini chart */}
          <div className="chart-bar" style={{ height: '40%' }}></div>
          <div className="chart-bar" style={{ height: '70%' }}></div>
          <div className="chart-bar" style={{ height: '50%' }}></div>
          <div className="chart-bar" style={{ height: '90%' }}></div>
          <div className="chart-bar" style={{ height: '60%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
