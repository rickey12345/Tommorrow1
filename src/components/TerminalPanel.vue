<template>
  <div class="terminal-panel" :class="{ open: isOpen }">
    <div class="header">
      <span>Terminal</span>
      <button @click="$emit('close')">
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="body" ref="bodyRef">
      <div v-for="(line, idx) in lines" :key="idx" class="line" :class="line.type">
        <span v-html="line.text"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';

const props = defineProps({
  isOpen: Boolean
});
const emit = defineEmits(['close', 'open-file']);

const lines = ref([
  { text: 'Terminal ready.', type: 'info' }
]);
const bodyRef = ref(null);

const log = (text, type = 'info') => {
  // Convert file paths to clickable links
  const processed = text.replace(/\b([\w\-]+\.\w+)\b/g, (match) => {
    return `<span class="file-link" data-file="${match}">${match}</span>`;
  });
  lines.value.push({ text: processed, type });
  nextTick(() => {
    if (bodyRef.value) bodyRef.value.scrollTop = bodyRef.value.scrollHeight;
  });
};

const clear = () => {
  lines.value = [];
};

const runCode = (code) => {
  if (!code) {
    log('No code to run.', 'error');
    return;
  }
  log('Running code...', 'info');
  try {
    // Capture console.log
    let logs = [];
    const originalLog = console.log;
    console.log = function(...args) {
      logs.push(args.join(' '));
      originalLog.apply(console, args);
    };
    const result = new Function(`
      try {
        ${code}
        return 'Execution completed successfully.';
      } catch (e) {
        return 'Error: ' + e.message;
      }
    `)();
    console.log = originalLog;
    if (logs.length) {
      logs.forEach(msg => log('> ' + msg, 'success'));
    }
    log(result, result.includes('Error') ? 'error' : 'success');
  } catch (e) {
    log('❌ Execution error: ' + e.message, 'error');
  }
};

// Handle file link clicks
const handleClick = (e) => {
  const link = e.target.closest('.file-link');
  if (link) {
    const file = link.dataset.file;
    emit('open-file', file);
  }
};

defineExpose({ log, clear, runCode });
</script>

<style scoped>
.terminal-panel {
  height: 0;
  background: #0d0d0d;
  border-top: 1px solid #1a2a1a;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: height 0.2s;
  flex-shrink: 0;
}
.terminal-panel.open {
  height: 180px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 12px;
  background: #0d0d0d;
  border-bottom: 1px solid #1a2a1a;
  flex-shrink: 0;
}
.header span {
  font-size: 11px;
  color: #5a7a5a;
}
.header button {
  background: none; border: none;
  color: #3a5a3a; cursor: pointer;
  font-size: 14px;
}
.header button:hover { color: #ff6b6b; }
.body {
  flex: 1;
  padding: 4px 12px;
  overflow-y: auto;
  font-size: 13px;
  font-family: 'JetBrains Mono', monospace;
  color: #7a9a7a;
  white-space: pre-wrap;
}
.line {
  padding: 1px 0;
}
.line.info { color: #7a9a7a; }
.line.success { color: #6aff6a; }
.line.error { color: #ff6b6b; }
.line .file-link {
  color: #3a7a3a;
  cursor: pointer;
  text-decoration: underline;
}
.line .file-link:hover {
  color: #6aff6a;
}
</style>