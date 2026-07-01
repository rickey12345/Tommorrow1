import axios from 'axios';
const API_BASE_URL = 'http://localhost:3000/api';
const api = axios.create({ baseURL: API_BASE_URL, headers: { 'Content-Type': 'application/json' } });
export default api;



const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000
});

api.interceptors.request.use(
  (config) => {
    console.log(`🌐 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (err) => Promise.reject(err)
);

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('❌ API Error:', err.response?.data || err.message);
    return Promise.reject(err);
  }
);

export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

export const getProjects = () => api.get('/projects');
export const getProject = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post('/projects', data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

export const getFiles = () => api.get('/files');
export const getFile = (id) => api.get(`/files/${id}`);
export const createFile = (data) => api.post('/files', data);
export const updateFile = (id, data) => api.put(`/files/${id}`, data);
export const deleteFile = (id) => api.delete(`/files/${id}`);

export const executeCode = (code, language, input) =>
  api.post('/runs/execute', { code, language, input });
export const getRuns = () => api.get('/runs');
export const getRun = (id) => api.get(`/runs/${id}`);
export const deleteRun = (id) => api.delete(`/runs/${id}`);

export default api;
import axios from 'axios';
const API_BASE_URL = 'http://localhost:3000/api';
const api = axios.create({ baseURL: API_BASE_URL, headers: { 'Content-Type': 'application/json' } });
export default api;