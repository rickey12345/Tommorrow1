<template>
  <div class="activity-bar">
    <div class="top-row">
      <button class="icon menu" @click="$emit('toggle-sidebar')" title="Menu">
        <svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
      </button>
    </div>
    <div class="primary-icons">
      <button class="icon" title="Explorer" @click="$emit('open-explorer')">
        <svg viewBox="0 0 24 24"><path d="M3 3h7l2 2h9v14H3V3z"/></svg>
      </button>
      <button class="icon" title="Search" @click="$emit('open-search')">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
      <button class="icon" title="Source Control" @click="$emit('open-source-control')">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
      </button>
      <button class="icon" title="Run" @click="$emit('run-code')">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </button>
      <button class="icon" title="Extensions" @click="$emit('open-extensions')">
        <svg viewBox="0 0 24 24"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z"/></svg>
      </button>
    </div>
    <div class="secondary-icons">
      <button class="icon" title="Terminal" @click="$emit('toggle-terminal')">
        <svg viewBox="0 0 24 24"><path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h6v2H7v-2zm0 4h10v2H7v-2z"/></svg>
      </button>
      <button class="icon" title="Profile" @click="$emit('open-profile')">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
defineEmits(['toggle-sidebar', 'toggle-terminal', 'run-code', 'open-explorer', 'open-search', 'open-source-control', 'open-extensions', 'open-profile']);
</script>

<style scoped>
.activity-bar {
  width: 52px;
  background: #0e1417;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 0;
  gap: 8px;
}
.top-row,
.primary-icons,
.secondary-icons {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.icon {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: #b8c6d0;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}
.icon:hover {
  background: rgba(0, 255, 150, 0.12);
  color: #ffffff;
}
.icon.menu {
  margin-bottom: 6px;
}
.icon svg {
  width: 22px;
  height: 22px;
  fill: currentColor;
}
</style>