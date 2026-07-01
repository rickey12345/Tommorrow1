import { reactive } from 'vue';
import axios from 'axios';

// API client – defined directly here
const API_BASE_URL = 'http://localhost:3000/api';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000
});

const state = reactive({
  projects: [],
  currentProject: null,
  loading: false,
  error: null
});

export const useProjectStore = () => {
  const loadProjects = async () => {
    state.loading = true;
    try {
      const res = await api.get('/projects');
      state.projects = res.data.data || [];
    } catch (e) {
      state.error = e.message;
      console.error(e);
    } finally {
      state.loading = false;
    }
  };

  const createProject = async (data) => {
    try {
      const res = await api.post('/projects', data);
      const project = res.data.data;
      state.projects.push(project);
      return project;
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const updateProject = async (id, data) => {
    try {
      const res = await api.put(`/projects/${id}`, data);
      const updated = res.data.data;
      const idx = state.projects.findIndex(p => p.id === id);
      if (idx !== -1) state.projects[idx] = updated;
      if (state.currentProject?.id === id) state.currentProject = updated;
      return updated;
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const deleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      state.projects = state.projects.filter(p => p.id !== id);
      if (state.currentProject?.id === id) state.currentProject = null;
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const setCurrentProject = (project) => {
    state.currentProject = project;
  };

  return {
    projects: state.projects,
    currentProject: state.currentProject,
    loading: state.loading,
    error: state.error,
    loadProjects,
    createProject,
    updateProject,
    deleteProject,
    setCurrentProject
  };
};