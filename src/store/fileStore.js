import { reactive } from 'vue';
import api from './api.js';

const state = reactive({
  files: [],
  currentFile: null,
  fileContents: {},
  loading: false
});

export const useFileStore = () => {
  const loadFiles = async () => {
    state.loading = true;
    try {
      const res = await api.get('/files/list');
      state.files = res.data.files || [];
    } catch { state.files = []; }
    state.loading = false;
  };
  const getFileContent = (path) => state.fileContents[path] || '';
  const openFile = async (path) => {
    try {
      const res = await api.get(`/files/${encodeURIComponent(path)}`);
      state.fileContents[path] = res.data.content || '';
      state.currentFile = path;
    } catch {
      state.fileContents[path] = '';
      state.currentFile = path;
    }
  };
  const saveFile = async (path, content) => {
    await api.post('/files', { path, content });
    state.fileContents[path] = content;
  };
  const createFile = async (path, content = '') => {
    await api.post('/files/create', { path, content });
    await loadFiles();
    state.fileContents[path] = content;
    state.currentFile = path;
  };
  const deleteFile = async (path) => {
    await api.delete(`/files/${encodeURIComponent(path)}`);
    delete state.fileContents[path];
    if (state.currentFile === path) state.currentFile = null;
    await loadFiles();
  };
  const getFileNames = () => state.files.filter(f => f.type !== 'folder').map(f => f.path || f.name);
  loadFiles();
  return {
    files: state.files,
    currentFile: state.currentFile,
    fileContents: state.fileContents,
    loading: state.loading,
    loadFiles,
    getFileContent,
    openFile,
    saveFile,
    createFile,
    deleteFile,
    getFileNames
  };
};