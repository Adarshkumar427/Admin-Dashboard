import React from 'react';
import { CheckCircle, AlertCircle, MessageSquare, Clock } from 'lucide-react';

const Notifications = () => {
  const notifications = [
    { id: 1, type: 'success', text: 'Project "Aura" was successfully deployed.', time: '2 mins ago', icon: CheckCircle },
    { id: 2, type: 'message', text: 'Sarah Chen left a comment on Task #12.', time: '1 hour ago', icon: MessageSquare },
    { id: 3, type: 'warning', text: 'Server capacity reaching 90% limit.', time: '3 hours ago', icon: AlertCircle },
    { id: 4, type: 'info', text: 'Weekly team report is available.', time: '5 hours ago', icon: Clock },
  ];

  return (
    <div className="notifications-page fade-in">
      <div className="page-header">
        <h2 className="text-gradient">Activity Feed</h2>
        <button className="text-btn">Mark all as read</button>
      </div>

      <div className="notifications-list">
        {notifications.map((notif) => (
          <div key={notif.id} className="glass-card notification-item">
            <div className={`notif-icon ${notif.type}`}>
              <notif.icon size={20} />
            </div>
            <div className="notif-content">
              <p className="notif-text">{notif.text}</p>
              <span className="text-muted text-xs">{notif.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
