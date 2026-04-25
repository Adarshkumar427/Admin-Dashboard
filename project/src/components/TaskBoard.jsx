import React from 'react';
import { MoreVertical, Calendar, Tag } from 'lucide-react';

const tasks = [
  { id: 1, title: 'Redesign Landing Page', status: 'In Progress', priority: 'High', date: 'Oct 24', color: '#3b82f6' },
  { id: 2, title: 'Implement Auth API', status: 'To Do', priority: 'Medium', date: 'Oct 26', color: '#8b5cf6' },
  { id: 3, title: 'User Testing Session', status: 'In Review', priority: 'High', date: 'Oct 22', color: '#10b981' },
  { id: 4, title: 'Fix CSS Grid Issues', status: 'Done', priority: 'Low', date: 'Oct 20', color: '#f59e0b' },
];

const TaskBoard = ({ searchQuery }) => {
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = ['To Do', 'In Progress', 'In Review', 'Done'];

  return (
    <div className="task-board">
      {columns.map(column => (
        <div key={column} className="board-column">
          <div className="column-header">
            <h3>{column}</h3>
            <span className="task-count">{filteredTasks.filter(t => t.status === column).length}</span>
          </div>
          
          <div className="column-tasks">
            {filteredTasks
              .filter(task => task.status === column)
              .map(task => (
                <div key={task.id} className="glass-card task-card">
                  <div className="task-priority-tag" style={{ backgroundColor: `${task.color}20`, color: task.color }}>
                    {task.priority}
                  </div>
                  <h4 className="task-title">{task.title}</h4>
                  <div className="task-meta">
                    <div className="meta-item">
                      <Calendar size={14} />
                      <span>{task.date}</span>
                    </div>
                    <div className="meta-item">
                      <Tag size={14} />
                      <span>Design</span>
                    </div>
                  </div>
                  <div className="task-footer">
                    <div className="assignees">
                      <div className="mini-avatar"></div>
                      <div className="mini-avatar"></div>
                    </div>
                    <button className="icon-btn-sm">
                      <MoreVertical size={14} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;
