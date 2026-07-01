<template>
  <div class="file-tree">
    <div class="file-tree-header">
      <span><i class="codicon codicon-files"></i> FILES</span>
      <div class="actions">
        <button class="action-btn" @click="$emit('create')"><i class="codicon codicon-new-file"></i></button>
        <button class="action-btn" @click="$emit('refresh')"><i class="codicon codicon-refresh"></i></button>
      </div>
    </div>
    <div class="file-tree-body">
      <div v-if="loading" class="loading">Loading...</div>
      <div v-else-if="files.length === 0" class="empty">No files</div>
      <div v-else class="tree">
        <div
          v-for="file in files"
          :key="file.id"
          class="file-item"
          :class="{ active: activeFile?.id === file.id }"
          @click="$emit('select', file)"
        >
          <i :class="['codicon', getIcon(file)]" class="file-icon"></i>
          <span class="file-name">{{ file.name }}</span>
          <button class="file-actions" @click.stop="$emit('delete', file)">
            <i class="codicon codicon-trash"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  files: Array,
  activeFile: Object,
  loading: Boolean
});
defineEmits(['select', 'create', 'refresh', 'delete']);

const getIcon = (file) => {
  const ext = file.name.split('.').pop().toLowerCase();
  const map = {
    js: 'codicon-javascript',
    vue: 'codicon-vue',
    css: 'codicon-css',
    html: 'codicon-html',
    json: 'codicon-json',
    md: 'codicon-markdown',
    py: 'codicon-python',
    java: 'codicon-java',
    cpp: 'codicon-cpp',
    go: 'codicon-go'
  };
  return map[ext] || 'codicon-file';
};
</script>

<style scoped>
/* similar to sidebar styles */
</style>