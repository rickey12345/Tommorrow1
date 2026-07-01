<template>
  <div class="editor-app">
    <ActivityBar />
    <Sidebar @open-file="openFile" @create-file="createFile" />
    <div class="main-content">
      <div class="editor-container">
        <div ref="editorContainer" class="monaco-wrapper"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import * as monaco from 'monaco-editor';
import ActivityBar from '@/components/ActivityBar.vue';
import Sidebar from '@/components/Sidebar.vue';
import { useFileStore } from '@/store/fileStore';

const fileStore = useFileStore();
const editorContainer = ref(null);
let editor = null;

const openFile = (file) => {
  if (!editor) return;
  editor.setValue(file.content || '');
  monaco.editor.setModelLanguage(editor.getModel(), file.language || 'plaintext');
};

const createFile = async (name) => {
  const newFile = await fileStore.createFile({ name, content: '', language: 'plaintext' });
  openFile(newFile);
};

onMounted(() => {
  if (editorContainer.value) {
    editor = monaco.editor.create(editorContainer.value, {
      value: fileStore.files[0]?.content || '// Welcome to Matrix 11',
      language: fileStore.files[0]?.language || 'javascript',
      theme: 'vs-dark',
      automaticLayout: true,
      fontSize: 14,
      minimap: { enabled: true },
      scrollbar: { vertical: 'visible', horizontal: 'visible' },
      tabSize: 2,
      insertSpaces: true
    });

    // Auto-save on content change
    editor.onDidChangeModelContent(() => {
      const current = fileStore.currentFile;
      if (current && editor) {
        const content = editor.getValue();
        fileStore.updateFileContent(current.id, content);
      }
    });

    // Open first file if exists
    if (fileStore.files.length) {
      openFile(fileStore.files[0]);
    }
  }
});
</script>

<style scoped>
.editor-app { display: flex; height: 100vh; background: #000; }
.main-content { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.editor-container { flex: 1; min-height: 0; }
.monaco-wrapper { width: 100%; height: 100%; }
</style>