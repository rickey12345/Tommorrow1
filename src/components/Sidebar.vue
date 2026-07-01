<template>
  <div class="sidebar" :class="{ open: isOpen }">
    <div class="header">
      <span>📁 Explorer</span>
      <div class="actions">
        <button @click="createNewFile" title="New File">
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
        </button>
      </div>
    </div>
    <div class="content">
      <div v-if="loading" class="loading">Loading...</div>
      <div v-else-if="!files || files.length === 0" class="empty">No files yet</div>
      <div v-else>
        <div
          v-for="file in files"
          :key="file.path || file.name"
          class="file-item"
          :class="{ active: file.path === activeFile }"
          @click="selectFile(file)"
        >
          <span class="icon">{{ file.type === 'folder' ? '📁' : '📄' }}</span>
          <span class="name">{{ file.name }}</span>
          <span class="actions">
            <button v-if="file.type !== 'folder'" @click.stop="$emit('delete-file', file.path || file.name)">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  isOpen: Boolean,
  files: Array,
  activeFile: String,
  loading: Boolean
});

const emit = defineEmits(['open-file', 'create-file', 'delete-file']);

const createNewFile = () => {
  const name = prompt('Enter file name (with extension):');
  if (name) emit('create-file', name);
};

const selectFile = (file) => {
  if (file.type !== 'folder') {
    emit('open-file', file.path || file.name);
  }
};
</script>

<style scoped>
.sidebar {
  width: 0;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: width 0.2s;
  flex-shrink: 0;
}
.sidebar.open {
  width: 220px;
}
.header {
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
}
.header .actions {
  display: flex;
  gap: 4px;
}
.header .actions button {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
}
.header .actions button:hover {
  color: var(--text-bright);
}
.content {
  flex: 1;
  overflow-y: auto;
  padding: 4px 0;
}
.loading, .empty {
  color: var(--text-secondary);
  text-align: center;
  padding: 20px;
  font-size: 13px;
}
.file-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 14px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  color: var(--text-secondary);
  transition: 0.15s;
  border-left: 2px solid transparent;
}
.file-item:hover {
  background: var(--bg-hover);
  color: var(--text-bright);
}
.file-item.active {
  background: var(--bg-hover);
  border-left-color: var(--accent);
  color: var(--text-bright);
}
.file-item .icon { font-size: 14px; width: 20px; }
.file-item .name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.file-item .actions { opacity: 0; transition: 0.2s; }
.file-item:hover .actions { opacity: 1; }
.file-item .actions button {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
}
.file-item .actions button:hover { color: #ff6b6b; }
</style>