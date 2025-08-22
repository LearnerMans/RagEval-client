const API_BASE_URL = 'http://localhost:3000';

// API service for project operations
export const projectAPI = {
  // Create a new project
  async createProject(projectData) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to create project');
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  },

  // Get all projects
  async getAllProjects() {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch projects');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  },

  // Get a specific project
  async getProject(projectId) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch project');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching project:', error);
      throw error;
    }
  },

  // Update a project
  async updateProject(projectId, projectData) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to update project');
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating project:', error);
      throw error;
    }
  },

  // Delete a project
  async deleteProject(projectId) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to delete project');
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  },
};

// API service for corpus ingest
export const corpusAPI = {
  async ingestCorpus({ projectId, files = [], urls = [] }) {
    const form = new FormData();
    form.append('project_id', projectId);
    form.append('urls', JSON.stringify(urls));
    for (const file of files) {
      form.append('files', file);
    }

    const response = await fetch(`${API_BASE_URL}/corpus/ingest`, {
      method: 'POST',
      body: form,
    });
    if (!response.ok) {
      let detail = 'Failed to ingest corpus';
      try { const err = await response.json(); detail = err.detail || detail; } catch {}
      throw new Error(detail);
    }
    return response.json();
  },
  async getCorpus(projectId) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch corpus');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching corpus:', error);
      throw error;
    }
  },
};

