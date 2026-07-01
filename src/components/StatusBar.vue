<template>
  <div class="status-bar">
    <div class="left">
      <span class="branch">🌿 main</span>
      <span>📍 Line 1, Col 1</span>
      <span>␣ Spaces: 2</span>
      <span>UTF-8</span>
    </div>
    <div class="right">
      <span class="lang">{{ language }}</span>
      <button @click="$emit('run')" class="run-btn" title="Run Code (Ctrl+R)">
        <svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z"/></svg>
      </button>
      <span>🔍</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentFile: String
});

defineEmits(['run']);

const language = computed(() => {
  if (!props.currentFile) return 'Plain Text';
  const ext = props.currentFile.split('.').pop().toLowerCase();
  const map = {
    js: 'JavaScript', jsx: 'JavaScript', ts: 'TypeScript',
    vue: 'Vue', html: 'HTML', css: 'CSS', json: 'JSON',
    md: 'Markdown', py: 'Python', java: 'Java', cpp: 'C++'
  };
  return map[ext] || 'Plain Text';
});
</script>

<style scoped>
.status-bar {
  display: flex;
  justify-content: space-between;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  padding: 2px 16px;
  font-size: 11px;
  color: var(--text-secondary);
  flex-shrink: 0;
  height: 24px;
  align-items: center;
}
.left, .right {
  display: flex;
  gap: 16px;
  align-items: center;
}
.right button, .right span {
  cursor: pointer;
  background: none;
  border: none;
  color: var(--text-secondary);
  padding: 0 2px;
}
.right button:hover, .right span:hover { color: var(--text-bright); }
.lang {
  background: var(--bg-hover);
  padding: 0 10px;
  border-radius: 3px;
  color: var(--text-bright);
}
.branch { color: var(--accent); }
.run-btn {
  display: flex;
  align-items: center;
}
.run-btn svg {
  fill: currentColor;
}
</style>