import React from 'react';
import Icon from './Icon.jsx';
import CardMenu from './CardMenu.jsx';

const ProjectCard = ({ project, onMenuToggle, isMenuOpen, onMenuAction, onNavigate }) => {
  // Format the created_at date
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Unknown date';
    }
  };

  const handleMenuAction = (action) => {
    onMenuAction(project.id, action);
  };

  return (
    // FIX #1: Added 'cursor-pointer' to signal interactivity.
    <div onClick={onNavigate}   className="bg-surface-default rounded-medium p-5 shadow-default transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-hover relative cursor-pointer">
      <div className="flex justify-between items-start mb-5">
        <h2 className="text-h2 font-semiBold text-text-primary">{project.name}</h2>
        <button
          onClick={(e) => onMenuToggle(project.id, e)}
          className="p-1.5 rounded-full transition-colors duration-200 hover:bg-gray-100"
          aria-label="Project options"
        >
          <Icon name="more_vert" className="text-text-secondary" />
        </button>
        {isMenuOpen && <CardMenu onAction={handleMenuAction} />}
      </div>
      
      {/* Description */}
      {project.description && (
        <div className="mb-4">
          <p className="text-body text-text-secondary line-clamp-2">
            {project.description}
          </p>
        </div>
      )}
      
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center text-body text-text-secondary">
          <Icon name="calendar_today" className="mr-small text-lg" />
          <span>Created {formatDate(project.created_at)}</span>
        </div>
        <div className="flex items-center text-body text-text-secondary">
          <Icon name="info" className="mr-small text-lg" />
          <span>ID: {project.id.slice(0, 8)}...</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
