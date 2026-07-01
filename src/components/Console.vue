<template>
  <div v-if="visible" class="console">
    <div class="console-header"><span><i class="codicon codicon-terminal"></i> Console</span>
      <button class="close-btn" @click="close"><i class="codicon codicon-close"></i></button>
    </div>
    <div class="console-body">
      <div v-for="(line, index) in lines" :key="index" class="line">
        <span class="prefix">{{ line.prefix }}</span>
        <span class="message">{{ line.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const visible = ref(true);
const lines = ref([]);
const close = () => { visible.value = false; };
const log = (msg, type = 'info') => {
  const prefixes = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' };
  lines.value.push({ prefix: prefixes[type] || 'ℹ️', message: msg });
};
defineExpose({ log, close });
</script>

<style scoped>
.console { height: 200px; background: #0d0d0d; border-top: 1px solid #2a2a3e; display: flex; flex-direction: column; }
.console-header {
  display: flex; justify-content: space-between; align-items: center; padding: 8px 16px; background: #000000;
  border-bottom: 1px solid #2a2a3e;
}
.console-header span { font-size: 13px; color: #a6adc8; font-weight: 600; }
.console-header span i { margin-right: 6px; }
.close-btn { background: none; border: none; color: #6c7086; cursor: pointer; font-size: 16px; }
.console-body { flex: 1; padding: 8px 16px; overflow-y: auto; font-family: 'JetBrains Mono', monospace; font-size: 13px; }
.line { padding: 2px 0; display: flex; gap: 8px; }
.prefix { color: #6c7086; }
.message { color: #cdd6f4; }
</style>