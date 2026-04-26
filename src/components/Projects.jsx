import React, { useState } from 'react';
import { MoreHorizontal, Plus, X, Edit2, Trash2 } from 'lucide-react';

const Projects = () => {
  const [projects, setProjects] = useState([
    { id: 1, name: 'Aura Dashboard', client: 'Internal', progress: 75, status: 'Active', color: '#3b82f6' },
    { id: 2, name: 'Eco-Tracker App', client: 'Green Earth', progress: 40, status: 'Active', color: '#10b981' },
    { id: 3, name: 'Nike Integration', client: 'Nike', progress: 100, status: 'Completed', color: '#8b5cf6' },
    { id: 4, name: 'Fintech Platform', client: 'Global Bank', progress: 15, status: 'On Hold', color: '#f59e0b' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState({ name: '', client: '', color: '#3b82f6' });
  const [activeMenu, setActiveMenu] = useState(null);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setCurrentProject({ name: '', client: '', color: '#3b82f6' });
    setShowModal(true);
  };

  const handleOpenEdit = (project) => {
    setIsEditing(true);
    setCurrentProject(project);
    setShowModal(true);
    setActiveMenu(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentProject.name || !currentProject.client) return;

    if (isEditing) {
      setProjects(projects.map(p => p.id === currentProject.id ? currentProject : p));
    } else {
      const projectToAdd = {
        ...currentProject,
        id: Date.now(),
        progress: 0,
        status: 'Active'
      };
      setProjects([projectToAdd, ...projects]);
    }
    setShowModal(false);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(prev => prev.filter(p => p.id !== id));
      setActiveMenu(null);
    }
  };

  return (
    <div className="projects-page fade-in">
      <div className="page-header">
        <h2 className="text-gradient">Projects Portfolio</h2>
        <button className="btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Project
        </button>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="glass-card project-wide-card">
            <div className="project-info">
              <div className="project-icon" style={{ backgroundColor: `${project.color}20`, color: project.color }}>
                {project.name.charAt(0)}
              </div>
              <div>
                <h4>{project.name}</h4>
                <p className="text-muted">{project.client}</p>
              </div>
            </div>
            
            <div className="project-progress-section">
              <div className="progress-label">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${project.progress}%`, backgroundColor: project.color }}
                ></div>
              </div>
            </div>

            <div className="project-status">
              <span className={`status-pill ${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
              <div className="menu-container">
                <button className="icon-btn" onClick={() => setActiveMenu(activeMenu === project.id ? null : project.id)}>
                  <MoreHorizontal size={20} />
                </button>
                
                {activeMenu === project.id && (
                  <div className="glass dropdown-menu fade-in" onClick={(e) => e.stopPropagation()}>
                    <button onClick={(e) => { e.stopPropagation(); handleOpenEdit(project); }}>
                      <Edit2 size={14} /> Edit
                    </button>
                    <button className="delete-action" onClick={(e) => handleDelete(e, project.id)}>
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="glass-card modal-content fade-in">
            <div className="modal-header">
              <h3>{isEditing ? 'Edit Project' : 'Create New Project'}</h3>
              <button className="icon-btn" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Project Name</label>
                <input 
                  type="text" 
                  className="glass-input"
                  value={currentProject.name}
                  onChange={(e) => setCurrentProject({...currentProject, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Client Name</label>
                <input 
                  type="text" 
                  className="glass-input"
                  value={currentProject.client}
                  onChange={(e) => setCurrentProject({...currentProject, client: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Theme Color</label>
                <div className="color-presets">
                  {['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'].map(c => (
                    <div 
                      key={c}
                      className={`color-preset ${currentProject.color === c ? 'active' : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => setCurrentProject({...currentProject, color: c})}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="text-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">
                  {isEditing ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
