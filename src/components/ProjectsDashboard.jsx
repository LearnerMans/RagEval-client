import React, { useState, useEffect } from 'react';
import Icon from './Icon.jsx';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import { projectAPI } from '../services/api.js';
import { useNavigate } from 'react-router-dom';

// --- Main Dashboard Component ---
const ProjectsDashboard = () => {
  const navigate = useNavigate();
  const [openMenuId, setOpenMenuId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects on component mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedProjects = await projectAPI.getAllProjects();
      setProjects(fetchedProjects);
    } catch (err) {
      setError('Failed to load projects');
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMenuToggle = (projectId, event) => {
    event.stopPropagation();
    setOpenMenuId(prevId => (prevId === projectId ? null : projectId));
  };
  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleMenuAction = async (projectId, action) => {
    setOpenMenuId(null); // Close the menu
    
    switch (action) {
      case 'delete':
        if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
          try {
            await projectAPI.deleteProject(projectId);
            setProjects(prevProjects => prevProjects.filter(project => project.id !== projectId));
            alert('Project deleted successfully!');
          } catch (err) {
            alert(`Failed to delete project: ${err.message}`);
            console.error('Error deleting project:', err);
          }
        }
        break;
      case 'edit':
        // TODO: Implement edit functionality
        alert('Edit functionality coming soon!');
        break;
      case 'share':
        // TODO: Implement share functionality
        alert('Share functionality coming soon!');
        break;
      default:
        console.warn('Unknown menu action:', action);
    }
  };

  const handleCreateProject = async (projectData) => {
    try {
      const newProject = await projectAPI.createProject(projectData);
      setProjects(prevProjects => [...prevProjects, newProject]);
      alert(`Project "${newProject.name}" created successfully!`);
    } catch (err) {
      alert(`Failed to create project: ${err.message}`);
      console.error('Error creating project:', err);
    }
  };
  
  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background-default font-sans">
        <main className="p-4 sm:p-6 md:p-10 overflow-y-auto relative">
          <div className="flex items-center justify-center h-full">
            <div className="text-text-secondary">Loading projects...</div>
          </div>
        </main>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-background-default font-sans">
        <main className="p-4 sm:p-6 md:p-10 overflow-y-auto relative">
          <div className="flex items-center justify-center h-full">
            <div className="text-red-500">{error}</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-default font-sans">
      {/* Main Content */}
      <main className="p-4 sm:p-6 md:p-10 overflow-y-auto relative">
        
        {/* Floating Action Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-10 md:right-10 w-[50px] h-[50px] bg-interactive-primary text-text-onInteractive rounded-full flex items-center justify-center shadow-default cursor-pointer transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-hover hover:bg-interactive-primaryHover"
          aria-label="Add new project"
        >
          <Icon name="add" className="text-[28px]" />
        </button>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-h1 font-semiBold text-text-primary">Projects</h1>
        </header>
        
        {/* Responsive Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-text-secondary mb-4">No projects yet</div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-interactive-primary text-text-onInteractive rounded-small hover:bg-interactive-primaryHover transition"
            >
              Create your first project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onMenuToggle={handleMenuToggle}
                onMenuAction={handleMenuAction}
                onNavigate={() => handleProjectClick(project.id)}
                isMenuOpen={openMenuId === project.id}
              />
            ))}
          </div>
        )}
      </main>

      {/* Project Creation Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
};

export default ProjectsDashboard;