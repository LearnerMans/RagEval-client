import React from 'react';
import Icon from './Icon.jsx';

const Sidebar = () => {
  return (
    <aside className="w-60 bg-sidebar flex-shrink-0 p-6">
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="mb-8">
          <h2 className="text-h2 font-semiBold text-text-primary mb-2">RAG Eval</h2>
          <p className="text-body text-text-secondary">Project Management</p>
        </div>
        
        {/* Navigation Menu */}
        <nav className="flex-1">
          <ul className="space-y-2">
            {[
              { icon: 'dashboard', label: 'Dashboard', active: true },
              { icon: 'folder', label: 'Projects' },
              { icon: 'analytics', label: 'Analytics' },
              { icon: 'settings', label: 'Settings' },
            ].map(item => (
              <li key={item.label}>
                <a 
                  href="#" 
                  className={`flex items-center px-4 py-3 rounded-medium transition-colors duration-200 ${
                    item.active 
                      ? 'bg-interactive-primary text-text-onInteractive' 
                      : 'text-text-primary hover:bg-gray-100'
                  }`}
                >
                  <Icon name={item.icon} className="mr-3 text-lg" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-gray-200">
          <div className="flex items-center px-4 py-3 text-text-secondary">
            <Icon name="account_circle" className="mr-3 text-lg" />
            <span className="text-body">User Profile</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
