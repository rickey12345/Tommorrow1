import { reactive } from 'vue';

const state = reactive({
  theme: 'vs-dark',
  fontSize: 14,
  tabSize: 2,
  minimap: true,
  openFiles: [],
  activeFileId: null
});

export const useEditorStore = () => {
  const updateSetting = (key, value) => {
    state[key] = value;
    localStorage.setItem('editorSettings', JSON.stringify(state));
  };

  const addOpenFile = (file) => {
    if (!state.openFiles.some(f => f.id === file.id)) {
      state.openFiles.push(file);
    }
    state.activeFileId = file.id;
  };

  const removeOpenFile = (fileId) => {
    state.openFiles = state.openFiles.filter(f => f.id !== fileId);
    if (state.activeFileId === fileId) {
      state.activeFileId = state.openFiles[0]?.id || null;
    }
  };

  const setActiveFile = (fileId) => {
    state.activeFileId = fileId;
  };

  const saved = localStorage.getItem('editorSettings');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed);
    } catch (e) { }
  }

  return { ...state, updateSetting, addOpenFile, removeOpenFile, setActiveFile };
};