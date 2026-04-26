import React, { useState } from 'react';
import { Mail, Shield, UserPlus, X } from 'lucide-react';

const Team = () => {
  const [members, setMembers] = useState([
    { name: 'Sarah Chen', role: 'Lead Designer', status: 'Online', email: 'sarah@aura.com' },
    { name: 'Marcus Wright', role: 'Frontend Developer', status: 'In Meeting', email: 'marcus@aura.com' },
    { name: 'Jessica Miller', role: 'Product Manager', status: 'Offline', email: 'jess@aura.com' },
    { name: 'David Kim', role: 'Fullstack Dev', status: 'Online', email: 'david@aura.com' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', role: 'Contributor', email: '' });

  const handleInvite = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.email) return;

    const memberToAdd = {
      ...newMember,
      status: 'Invited'
    };

    setMembers([...members, memberToAdd]);
    setNewMember({ name: '', role: 'Contributor', email: '' });
    setShowModal(false);
  };

  return (
    <div className="team-page fade-in">
       <div className="page-header">
        <h2 className="text-gradient">Team Members</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <UserPlus size={18} /> Invite Member
        </button>
      </div>

      <div className="glass-card table-container">
        <table className="team-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, index) => (
              <tr key={index}>
                <td>
                  <div className="member-cell">
                    <div className="avatar-sm" style={{ 
                      background: `linear-gradient(135deg, var(--primary), var(--secondary))`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <div className="member-name">{member.name}</div>
                      <div className="text-muted text-xs">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="role-badge">
                    <Shield size={12} className="primary-text" /> {member.role}
                  </div>
                </td>
                <td>
                  <span className={`status-text ${member.status.toLowerCase().replace(' ', '-')}`}>
                    {member.status}
                  </span>
                </td>
                <td>
                  <button className="icon-btn-sm">
                    <Mail size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="glass-card modal-content fade-in">
            <div className="modal-header">
              <h3>Invite Team Member</h3>
              <button className="icon-btn" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleInvite}>
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  className="glass-input"
                  placeholder="John Doe"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  className="glass-input"
                  placeholder="john@example.com"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select 
                  className="glass-input"
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                  style={{ appearance: 'none', background: 'var(--bg-glass)' }}
                >
                  <option value="Lead">Lead</option>
                  <option value="Senior Developer">Senior Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Contributor">Contributor</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="text-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Send Invitation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;
