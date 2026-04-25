import React from 'react';
import { HelpCircle, MessageCircle, FileText, ExternalLink } from 'lucide-react';

const Support = () => {
  return (
    <div className="support-page fade-in">
      <div className="page-header">
        <h2 className="text-gradient">Help & Support</h2>
      </div>

      <div className="support-cards">
        <div className="glass-card support-item">
          <FileText size={32} className="primary-text" />
          <h3>Documentation</h3>
          <p className="text-muted">Explore our guides and API references to get started.</p>
          <button className="text-btn">Browse Docs <ExternalLink size={14} /></button>
        </div>

        <div className="glass-card support-item">
          <MessageCircle size={32} className="secondary-text" />
          <h3>Live Chat</h3>
          <p className="text-muted">Chat with our engineering team for real-time help.</p>
          <button className="btn-primary">Start Chat</button>
        </div>

        <div className="glass-card support-item">
          <HelpCircle size={32} className="accent-text" />
          <h3>FAQs</h3>
          <p className="text-muted">Find quick answers to common questions about Aura.</p>
          <button className="text-btn">View FAQs</button>
        </div>
      </div>
    </div>
  );
};

export default Support;
