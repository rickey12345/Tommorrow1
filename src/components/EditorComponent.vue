<template>
  <div ref="container" class="editor-container"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import * as monaco from 'monaco-editor';

const props = defineProps({
  file: { type: String, default: '' }
});

const emit = defineEmits(['save']);

const container = ref(null);
let editor = null;

onMounted(() => {
  if (container.value) {
    editor = monaco.editor.create(container.value, {
      value: '',
      language: 'javascript',
      theme: 'vs-dark',
      automaticLayout: true,
      fontSize: 14,
      fontFamily: 'JetBrains Mono, Cascadia Code, monospace',
      minimap: { enabled: true },
      tabSize: 2,
      insertSpaces: true
    });

    // Auto-save on content change (debounced)
    let saveTimeout;
    editor.onDidChangeModelContent(() => {
      clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        const content = editor.getValue();
        emit('save', content, props.file);
      }, 1000);
    });
  }
});

onBeforeUnmount(() => {
  if (editor) editor.dispose();
});

defineExpose({
  setContent: (value) => {
    if (editor) {
      editor.setValue(value || '');
      const lang = getLanguage(props.file);
      monaco.editor.setModelLanguage(editor.getModel(), lang);
    }
  },
  getContent: () => editor?.getValue() || ''
});

function getLanguage(filename) {
  if (!filename) return 'plaintext';
  const ext = filename.split('.').pop().toLowerCase();
  const map = {
    js: 'javascript', jsx: 'javascript', ts: 'typescript',
    vue: 'html', html: 'html', css: 'css', json: 'json',
    md: 'markdown', py: 'python', java: 'java', cpp: 'cpp'
  };
  return map[ext] || 'plaintext';
}
</script>

<style scoped>
.editor-container {
  width: 100%;
  height: 100%;
  background: var(--bg-primary);
}
</style>