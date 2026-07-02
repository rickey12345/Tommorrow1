<template>
  <div class="editor-app">
    <div class="activity-bar">
      <button class="icon logo" title="App logo">
        <span class="logo-mark">M</span>
      </button>
      <div class="activity-group">
        <button class="icon" :class="{ active: activeSidebarTab === 'explorer' }" @click="setSidebarTab('explorer')" title="Explorer">
          <svg viewBox="0 0 24 24"><path d="M3 3h7l2 2h9v14H3V3z"/></svg>
        </button>
        <button class="icon" :class="{ active: activeSidebarTab === 'search' }" @click="setSidebarTab('search')" title="Search">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
        <button class="icon" :class="{ active: activeSidebarTab === 'scm' }" @click="setSidebarTab('scm')" title="Source Control">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        </button>
        <button class="icon" :class="{ active: activeSidebarTab === 'extensions' }" @click="setSidebarTab('extensions')" title="Extensions">
          <svg viewBox="0 0 24 24"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z"/></svg>
        </button>
      </div>
      <div class="activity-spacer"></div>
      <button class="icon" title="Run" @click="runCode">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </button>
      <button class="icon" @click="toggleTerminal" title="Terminal">
        <svg viewBox="0 0 24 24"><path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h6v2H7v-2zm0 4h10v2H7v-2z"/></svg>
      </button>
      <button class="icon" @click="toggleSettings" title="Settings">
        <svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.64-.06-.94l2.03-1.58a.5.5 0 00.12-.6l-1.92-3.32a.5.5 0 00-.6-.22l-2.39.96a7.007 7.007 0 00-1.62-.94l-.36-2.54A.5.5 0 0014.78 3h-3.56a.5.5 0 00-.5.43l-.36 2.54c-.59.22-1.14.52-1.62.94l-2.39-.96a.5.5 0 00-.6.22L2.81 8.88a.5.5 0 00.12.6l2.03 1.58c-.04.31-.06.63-.06.94s.02.64.06.94L2.93 14.5a.5.5 0 00-.12.6l1.92 3.32c.14.24.42.34.68.22l2.39-.96c.48.42 1.03.72 1.62.94l.36 2.54c.05.27.28.43.5.43h3.56c.28 0 .52-.19.5-.43l.36-2.54c.59-.22 1.14-.52 1.62-.94l2.39.96c.26.11.54.02.68-.22l1.92-3.32a.5.5 0 00-.12-.6l-2.03-1.58zM12 15.5A3.5 3.5 0 1112 8a3.5 3.5 0 010 7.5z"/></svg>
      </button>
      <button class="icon" @click="$router.push('/profile')" title="Profile">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </button>
    </div>

    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="pane-header">
        <span>{{ sidebarTitle }}</span>
        <button @click="toggleSidebar" title="Collapse sidebar">
          <svg viewBox="0 0 24 24"><path d="M9.41 7.41L8 8.83l4.59 4.59L8 17.99l1.41 1.41L14.83 12z"/></svg>
        </button>
      </div>
      <div class="pane-content">
        <template v-if="activeSidebarTab === 'explorer'">
          <div class="pane-actions">
            <button @click="createFile">New File</button>
            <button @click="triggerFileImport">Import File</button>
          </div>
          <div class="files">
            <div v-if="fileStore.loading" class="status">Loading files...</div>
            <div v-else-if="fileStore.files.length === 0" class="status">No files yet</div>
            <div v-else>
              <div
                v-for="file in fileStore.files"
                :key="file.path || file.name"
                class="file-item"
                :class="{ active: file.path === fileStore.currentFile }"
                @click="openFile(file.path || file.name)"
              >
                <span>{{ file.name }}</span>
                <button class="delete" @click.stop="deleteFile(file)">×</button>
              </div>
            </div>
          </div>
        </template>
        <template v-else-if="activeSidebarTab === 'search'">
          <div class="search-box">
            <input v-model="searchQuery" placeholder="Search files..." />
          </div>
          <div class="search-results">
            <div v-if="!searchQuery" class="status">Type to search file names.</div>
            <div v-else-if="searchResults.length === 0" class="status">No results found.</div>
            <div v-else>
              <div v-for="file in searchResults" :key="file.path || file.name" class="search-result" @click="openFile(file.path || file.name)">{{ file.name }}</div>
            </div>
          </div>
        </template>
        <template v-else-if="activeSidebarTab === 'scm'">
          <div class="scm-panel">
            <p class="status">Source control is simulated inside this workspace.</p>
            <textarea rows="5" placeholder="Commit message"></textarea>
            <button>Commit</button>
          </div>
        </template>
        <template v-else-if="activeSidebarTab === 'extensions'">
          <div class="extensions-list">
            <div v-for="ext in extensionItems" :key="ext.name" class="extension-card">
              <div>
                <strong>{{ ext.name }}</strong>
                <p>{{ ext.description }}</p>
              </div>
              <button @click="installExtension(ext)" :disabled="ext.installed">{{ ext.installed ? 'Installed' : 'Install' }}</button>
            </div>
          </div>
        </template>
      </div>
    </aside>

    <main class="main">
      <div class="menu-bar">
        <div class="menu-brand">
          <span class="brand-mark">M</span>
          <strong>MATRIX CODE EDITOR</strong>
        </div>
        <div class="menu-items">
          <span>FILE</span>
          <span>EDIT</span>
          <span>SELECTION</span>
          <span>VIEW</span>
          <span>GO</span>
          <span>RUN</span>
          <span>TERMINAL</span>
          <span>HELP</span>
        </div>
        <div class="menu-actions">
          <button title="Search">
            <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l4.99 4.99L20.49 19l-4.99-5z"/></svg>
          </button>
          <button title="Settings">
            <svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.64-.06-.94l2.03-1.58a.5.5 0 00.12-.6l-1.92-3.32a.5.5 0 00-.6-.22l-2.39.96a7.007 7.007 0 00-1.62-.94l-.36-2.54A.5.5 0 0014.78 3h-3.56a.5.5 0 00-.5.43l-.36 2.54c-.59.22-1.14.52-1.62.94l-2.39-.96a.5.5 0 00-.6.22L2.81 8.88a.5.5 0 00.12.6l2.03 1.58c-.04.31-.06.63-.06.94s.02.64.06.94L2.93 14.5a.5.5 0 00-.12.6l1.92 3.32c.14.24.42.34.68.22l2.39-.96c.48.42 1.03.72 1.62.94l.36 2.54c.05.27.28.43.5.43h3.56c.28 0 .52-.19.5-.43l.36-2.54c.59-.22 1.14-.52 1.62-.94l2.39.96c.26.11.54.02.68-.22l1.92-3.32a.5.5 0 00-.12-.6l-2.03-1.58zM12 15.5A3.5 3.5 0 1112 8a3.5 3.5 0 010 7.5z"/></svg>
          </button>
        </div>
      </div>

      <div class="topbar">
        <div class="info">
          <strong>{{ currentFileLabel }}</strong>
          <span v-if="fileStore.currentFile">• Auto-save enabled</span>
          <span v-else>Open a file to begin</span>
        </div>
        <div class="actions">
          <button @click="createFile" title="New file">
            <svg viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" /></svg>
          </button>
          <button @click="triggerFileImport" title="Import file">
            <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4zm3 4v8h10V8H7zm5 2l3 3h-2v4h-2v-4H9l3-3z" /></svg>
          </button>
          <button @click="saveCurrentFile" :disabled="!fileStore.currentFile" title="Save file">
            <svg viewBox="0 0 24 24"><path d="M17 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V7l-4-4zM5 5h10v4H5V5zm0 7h14v5H5v-5z"/></svg>
          </button>
          <button @click="openBrowserPreview" :disabled="!fileStore.currentFile" title="Preview file">
            <svg viewBox="0 0 24 24"><path d="M12 5c-7 0-10 6-10 6s3 6 10 6 10-6 10-6-3-6-10-6zm0 10a4 4 0 110-8 4 4 0 010 8z"/></svg>
          </button>
          <button @click="downloadWorkspace" :disabled="!fileStore.currentFile" title="Download workspace">
            <svg viewBox="0 0 24 24"><path d="M5 20h14v-2H5v2zm7-14l-5 5h3v4h4v-4h3l-5-5z"/></svg>
          </button>
          <button @click="toggleSettings" title="Settings">
            <svg viewBox="0 0 24 24"><path d="M12 8.5A3.5 3.5 0 1112 15a3.5 3.5 0 010-6.5zm0-5c1.3 0 2.5.3 3.6.9l1.9-1.2 1.4 2.4-1.9 1.2c.4 1.1.6 2.3.6 3.6s-.2 2.5-.6 3.6l1.9 1.2-1.4 2.4-1.9-1.2A9.94 9.94 0 0112 21c-1.3 0-2.5-.3-3.6-.9l-1.9 1.2-1.4-2.4 1.9-1.2A9.94 9.94 0 013 12c0-1.3.3-2.5.9-3.6L2 7.2 3.4 4.8l1.9 1.2A9.94 9.94 0 0112 3.5z"/></svg>
          </button>
          <input ref="fileInput" type="file" accept=".js,.ts,.py,.html,.css,.json,.txt" @change="importFileFromPc" hidden />
        </div>
      </div>

      <div class="tab-bar">
        <div class="tabs">
          <button v-for="file in fileStore.files.slice(0, 4)" :key="file.name" class="tab" :class="{ active: file.name === currentFileLabel }">
            {{ file.name }}
          </button>
          <button class="tab add">+</button>
        </div>
      </div>

      <div class="workspace-grid">
        <div class="editor-area">
          <div ref="editorContainer" class="editor"></div>

          <section class="terminal" :class="{ open: terminalOpen }">
            <div class="term-header">
              <span>Terminal</span>
              <button @click="terminalOpen = false">
                <svg viewBox="0 0 24 24"><path d="M6 19l12-12M18 19L6 7"/></svg>
              </button>
            </div>
            <div class="terminal-tabs">
              <button class="active">TERMINAL</button>
              <button>PROBLEMS</button>
              <button>OUTPUT</button>
              <button>DEBUG CONSOLE</button>
              <button>GITLENS</button>
            </div>
            <div class="term-body" ref="termBody"></div>
          </section>
        </div>

        <aside class="right-panel">
          <div class="panel-header">
            <span>AI ASSISTANT</span>
            <button @click="toggleSettings">×</button>
          </div>
          <p class="panel-message">Hello, Developer! How can I help you today?</p>
          <div class="panel-actions">
            <button>Explain Code</button>
            <button>Find Bugs</button>
            <button>Optimize</button>
            <button>Generate Tests</button>
          </div>
          <div class="panel-section">
            <div class="section-title">SYMBOLS</div>
            <div class="symbol-row"><span>container</span><span>div</span></div>
            <div class="symbol-row"><span>title</span><span>h1</span></div>
            <div class="symbol-row"><span>subtitle</span><span>p</span></div>
            <div class="symbol-row"><span>Button</span><span>component</span></div>
            <div class="symbol-row"><span>handleClick</span><span>function</span></div>
            <div class="symbol-row"><span>isLoading</span><span>variable</span></div>
          </div>
          <div class="panel-section">
            <div class="section-title">MINIMAP</div>
            <div class="minimap-preview"></div>
          </div>
        </aside>
      </div>

      <div class="command-bar">
        <input
          type="text"
          v-model="commandInput"
          @keyup.enter="executeCommand"
          placeholder="Type command: save, preview, download, restart"
        />
        <button @click="executeCommand">Run</button>
        <span class="command-status">{{ commandStatus }}</span>
      </div>

      <div class="preview-panel" v-if="previewHtml">
        <div class="preview-header">
          <span>Browser Preview</span>
          <button @click="previewHtml = ''">Close</button>
        </div>
        <iframe class="preview-frame" :srcdoc="previewHtml"></iframe>
      </div>

      <div v-if="settingsOpen" class="settings-panel">
        <div class="settings-header">
          <div>
            <div class="panel-title">Workspace Settings</div>
            <div class="panel-subtitle">Customize editor behavior and connect PC tools quickly.</div>
          </div>
          <button class="close-btn" @click="toggleSettings">Close</button>
        </div>
        <div class="settings-grid-wide">
          <section class="settings-card">
            <div class="card-title">Editor appearance</div>
            <div class="settings-grid">
              <label>
                Theme
                <select v-model="theme">
                  <option value="vs-dark">Dark</option>
                  <option value="vs">Light</option>
                </select>
              </label>
              <label>
                Code color theme
                <select v-model="codeColor">
                  <option value="vs-dark">VS Dark</option>
                  <option value="vs">VS Light</option>
                  <option value="hc-black">High Contrast</option>
                  <option value="custom">Custom RGB</option>
                </select>
              </label>
              <label v-if="codeColor === 'custom'">
                Accent color (RGB)
                <input type="text" v-model="customAccent" placeholder="rgb(75,219,106)" />
              </label>
              <label v-if="codeColor === 'custom'">
                Error color (RGB)
                <input type="text" v-model="errorAccent" placeholder="rgb(255,107,107)" />
              </label>
              <label>
                Font Size
                <input type="number" min="10" max="24" v-model.number="fontSize" />
              </label>
              <label>
                Tab Size
                <input type="number" min="2" max="8" v-model.number="tabSize" />
              </label>
              <label class="checkbox-row">
                <span>Minimap</span>
                <input type="checkbox" v-model="minimap" />
              </label>
            </div>
          </section>

          <section class="settings-card">
            <div class="card-title">AI connection</div>
            <div class="settings-grid">
              <label class="checkbox-row">
                <span>Enable AI assistant</span>
                <input type="checkbox" v-model="aiEnabled" />
              </label>
              <label>
                Provider
                <select v-model="aiProvider">
                  <option value="openai">OpenAI</option>
                  <option value="local">Local AI</option>
                </select>
              </label>
              <label>
                API Key
                <input type="password" v-model="aiKey" placeholder="Enter your AI key" />
              </label>
            </div>
            <div class="ai-actions">
              <button @click="connectAI" :disabled="!aiEnabled">Connect AI</button>
              <span class="ai-status">{{ aiStatus }}</span>
            </div>
          </section>
        </div>
        <div class="settings-note">
          Import files from your PC and export code using the Download button. The app landing page explains how to download your workspace.
        </div>
        <div class="settings-actions">
          <button class="apply-btn" @click="applySettings">Apply</button>
          <button class="secondary-btn" @click="triggerFileImport">Import PC File</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import api from '../store/api.js';
import { useFileStore } from '../store/fileStore';
import { useEditorStore } from '../store/editorStore';
import * as monaco from 'monaco-editor';

const fileStore = useFileStore();
const editorStore = useEditorStore();
const editorContainer = ref(null);
const termBody = ref(null);
const fileInput = ref(null);
let editor = null;
const sidebarOpen = ref(true);
const terminalOpen = ref(false);
const settingsOpen = ref(false);
const activeSidebarTab = ref('explorer');
const searchQuery = ref('');
const terminalLogs = ref([]);
const commandInput = ref('');
const commandStatus = ref('Ready');
const previewHtml = ref('');
const theme = ref(editorStore.theme || 'vs-dark');
const fontSize = ref(editorStore.fontSize || 14);
const tabSize = ref(editorStore.tabSize || 2);
const minimap = ref(editorStore.minimap ?? true);
const codeColor = ref(editorStore.codeColor || 'vs-dark');
const customAccent = ref('rgb(75, 219, 106)');
const errorAccent = ref('rgb(255, 107, 107)');
const aiEnabled = ref(false);
const aiProvider = ref('openai');
const aiKey = ref('');
const aiStatus = ref('Disconnected');
const extensionItems = ref([
  { name: 'Neon Theme', description: 'Stylish neon lighting for the editor and panels.', installed: true },
  { name: 'Terminal Plus', description: 'Enhanced terminal experience inside the app.', installed: false },
  { name: 'Runner Pro', description: 'Quickly run code with one click from the editor.', installed: false }
]);

const explorerFiles = computed(() => fileStore.files.map(file => ({ ...file })));
const getDisplayName = (file) => file.name || file.path || 'Untitled';

const currentFileLabel = computed(() => fileStore.currentFile || 'Untitled');
const currentFileType = computed(() => (fileStore.currentFile?.split('.').pop() || 'js').toLowerCase());
const sidebarTitle = computed(() => {
  switch (activeSidebarTab.value) {
    case 'search': return 'Search';
    case 'scm': return 'Source Control';
    case 'extensions': return 'Extensions';
    default: return 'Explorer';
  }
});
const searchResults = computed(() => {
  if (!searchQuery.value) return [];
  return fileStore.files.filter(file => file.name.toLowerCase().includes(searchQuery.value.toLowerCase()));
});
const runLanguage = computed(() => {
  const ext = currentFileType.value;
  if (ext === 'ps1') return 'powershell';
  if (ext === 'py') return 'python';
  if (ext === 'js') return 'javascript';
  if (ext === 'html') return 'html';
  return 'powershell';
});

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};

const toggleTerminal = () => {
  terminalOpen.value = !terminalOpen.value;
};

const getLanguage = (path) => {
  const ext = path?.split('.').pop()?.toLowerCase() || 'js';
  const map = { js: 'javascript', vue: 'html', css: 'css', json: 'json', md: 'markdown', html: 'html' };
  return map[ext] || 'plaintext';
};

const parseRgb = (value) => {
  const match = value.match(/(\d{1,3})\D+(\d{1,3})\D+(\d{1,3})/);
  if (!match) return '#4bdb6a';
  const [_, r, g, b] = match.map(Number);
  const clamp = (n) => Math.max(0, Math.min(255, n));
  return `#${[clamp(r), clamp(g), clamp(b)].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
};

const normalizeColor = (value) => {
  if (!value) return '#4bdb6a';
  if (value.startsWith('#')) return value;
  if (value.startsWith('rgb')) return parseRgb(value);
  return value;
};

const defineCustomEditorTheme = () => {
  const accent = normalizeColor(customAccent.value);
  const errorColor = normalizeColor(errorAccent.value);
  monaco.editor.defineTheme('custom-rgb', {
    base: codeColor.value === 'vs' ? 'vs' : codeColor.value === 'hc-black' ? 'hc-black' : 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'C586C0', fontStyle: 'bold' },
      { token: 'string', foreground: 'CE9178' },
      { token: 'number', foreground: 'B5CEA8' },
      { token: 'comment', foreground: '6A9955', fontStyle: 'italic' },
      { token: 'identifier', foreground: accent.replace('#', '') },
      { token: 'delimiter', foreground: 'D4D4D4' }
    ],
    colors: {
      'editor.foreground': accent,
      'editor.background': codeColor.value === 'vs' ? '#ffffff' : codeColor.value === 'hc-black' ? '#000000' : '#0b1013',
      'editorLineNumber.foreground': '#5a7d6c',
      'editorCursor.foreground': accent,
      'editorError.foreground': errorColor,
      'editorError.border': errorColor,
      'editorLineHighlightBackground': 'rgba(0,255,150,0.06)',
      'editor.selectionBackground': 'rgba(75,219,106,0.18)',
      'editor.inactiveSelectionBackground': 'rgba(75,219,106,0.1)'
    }
  });
  return 'custom-rgb';
};

const updateTerminal = () => {
  if (!termBody.value) return;
  termBody.value.innerHTML = terminalLogs.value
    .map(entry => `<div class="term-line term-${entry.type || 'info'}">${entry.message}</div>`)
    .join('');
  termBody.value.scrollTop = termBody.value.scrollHeight;
};

const logTerminal = (message, type = 'info') => {
  terminalLogs.value.push({ message, type });
  updateTerminal();
};

const openFile = async (path) => {
  await fileStore.openFile(path);
  if (!editor) return;
  editor.setValue(fileStore.getFileContent(path));
  monaco.editor.setModelLanguage(editor.getModel(), getLanguage(path));
};

const restartApp = () => {
  window.location.reload();
};

const openBrowserPreview = () => {
  if (!editor || !fileStore.currentFile) return;
  const code = editor.getValue();
  const ext = currentFileType.value;
  const scriptOpen = '<' + 'script>';
  const scriptClose = '<' + '/script>';
  const bodyClose = '<' + '/body>';
  const htmlClose = '<' + '/html>';
  let html = '';
  if (ext === 'html') {
    html = code;
  } else if (ext === 'js') {
    const regexClose = new RegExp('<' + '/script>', 'g');
    html = '<!DOCTYPE html><html><body>' + scriptOpen + code.replace(regexClose, scriptClose) + scriptClose + bodyClose + htmlClose;
  } else {
    html = '<!DOCTYPE html><html><body><pre>' + code.replace(/</g, '&lt;') + '</pre>' + bodyClose + htmlClose;
  }
  previewHtml.value = html;
  const preview = window.open('', '_blank');
  if (preview) {
    preview.document.open();
    preview.document.write(html);
    preview.document.close();
  }
};

const toggleSettings = () => {
  settingsOpen.value = !settingsOpen.value;
};

const setSidebarTab = (tab) => {
  activeSidebarTab.value = tab;
};

const installExtension = (ext) => {
  ext.installed = true;
};

const triggerFileImport = () => {
  if (fileInput.value) {
    fileInput.value.click();
  }
};

const importFileFromPc = async (event) => {
  const file = event.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const content = reader.result || '';
    const name = file.name;
    try {
      await fileStore.createFile(name, content.toString());
      await openFile(name);
      logTerminal(`Imported ${name}`);
    } catch (err) {
      logTerminal('[Error] Failed to import file from PC.');
    }
  };
  reader.readAsText(file);
};

const applySettings = () => {
  if (!editor) return;
  if (codeColor.value === 'custom') {
    const themeName = defineCustomEditorTheme();
    monaco.editor.setTheme(themeName);
  } else {
    monaco.editor.setTheme(codeColor.value);
  }
  editor.updateOptions({ fontSize: fontSize.value, tabSize: tabSize.value, minimap: { enabled: minimap.value } });
  editorStore.updateSetting('theme', theme.value);
  editorStore.updateSetting('fontSize', fontSize.value);
  editorStore.updateSetting('tabSize', tabSize.value);
  editorStore.updateSetting('minimap', minimap.value);
  editorStore.updateSetting('codeColor', codeColor.value);
  editorStore.updateSetting('customAccent', customAccent.value);
  editorStore.updateSetting('errorAccent', errorAccent.value);
  logTerminal('Settings applied.', 'success');
};

const connectAI = () => {
  if (!aiEnabled.value) {
    aiStatus.value = 'AI disabled';
    return;
  }
  if (!aiKey.value) {
    aiStatus.value = 'Enter API key';
    return;
  }
  aiStatus.value = `Connected (${aiProvider.value})`;
  logTerminal(`AI connected to ${aiProvider.value}`);
};

const registerCompletionProviders = () => {
  monaco.languages.registerCompletionItemProvider('javascript', {
    provideCompletionItems: () => ({
      suggestions: [
        { label: 'import', kind: monaco.languages.CompletionItemKind.Keyword, insertText: 'import ${1:module} from "${2:path}";', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Import a module' },
        { label: 'if', kind: monaco.languages.CompletionItemKind.Keyword, insertText: 'if (${1:condition}) {\n  $0\n}', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'If statement' },
        { label: 'interface', kind: monaco.languages.CompletionItemKind.Keyword, insertText: 'interface ${1:Name} {\n  $0\n}', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Interface declaration' },
        { label: 'in', kind: monaco.languages.CompletionItemKind.Keyword, insertText: 'in', documentation: 'in operator' },
        { label: 'instanceof', kind: monaco.languages.CompletionItemKind.Keyword, insertText: 'instanceof', documentation: 'instanceof operator' }
      ]
    })
  });

  monaco.languages.registerCompletionItemProvider('html', {
    provideCompletionItems: () => ({
      suggestions: [
        { label: 'input', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<input type="text" placeholder="${1:Text}" />', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Input field' },
        { label: 'img', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<img src="${1:url}" alt="${2:description}" />', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Image tag' },
        { label: 'iframe', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '<iframe src="${1:url}" title="${2:title}"></iframe>', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, documentation: 'Iframe' }
      ]
    })
  });
};

const getFileExt = (name) => {
  const parts = name?.split('.') || [];
  return parts.length > 1 ? '.' + parts.pop() : '';
};

const createFile = async () => {
  const name = prompt('Enter file name with extension (e.g. index.js):');
  if (!name) return;
  try {
    await fileStore.createFile(name);
    await fileStore.loadFiles();
    await openFile(name);
  } catch (error) {
    logTerminal('[Error] Failed to create file.');
  }
};

const deleteFile = async (file) => {
  if (!file.path) return;
  if (!confirm(`Delete ${file.name}?`)) return;
  await fileStore.deleteFile(file.path);
  logTerminal(`Deleted ${file.name}`);
  const nextFile = fileStore.getFileNames()[0];
  if (nextFile) await openFile(nextFile);
};

const saveCurrentFile = async () => {
  if (!editor || !fileStore.currentFile) return;
  await fileStore.saveFile(fileStore.currentFile, editor.getValue());
  logTerminal(`Saved ${fileStore.currentFile}`);
};

const runCode = async () => {
  if (!editor) return;
  const code = editor.getValue();
  const language = runLanguage.value;
  logTerminal('Running code on server...', 'info');
  try {
    const res = await api.post('/run/execute', { code, language, input: '' });
    const data = res.data.data;
    if (data.output) logTerminal(data.output, 'success');
    if (data.error) logTerminal(data.error, 'error');
    logTerminal(`Status: ${data.status} • ${data.executionTime}ms`, 'info');
  } catch (error) {
    logTerminal('[Error] ' + (error.response?.data?.message || error.message), 'error');
  }
  if (!terminalOpen.value) terminalOpen.value = true;
};

const downloadWorkspace = () => {
  if (!fileStore.currentFile) return;
  const fileName = fileStore.currentFile.split('/').pop();
  const blob = new Blob([editor.getValue()], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
  logTerminal(`Downloaded ${fileName}`, 'success');
};

const runShell = async (command) => {
  if (!command) {
    logTerminal('No shell command specified.', 'error');
    return;
  }
  logTerminal(`Running shell command: ${command}`, 'info');
  try {
    const res = await api.post('/run/execute', { code: command, language: 'powershell', input: '' });
    const data = res.data.data;
    if (data.output) logTerminal(data.output, 'success');
    if (data.error) logTerminal(data.error, 'error');
    logTerminal(`Status: ${data.status} • ${data.executionTime}ms`, 'info');
  } catch (error) {
    logTerminal('[Error] ' + (error.response?.data?.message || error.message), 'error');
  }
  if (!terminalOpen.value) terminalOpen.value = true;
};

const executeCommand = async () => {
  if (!commandInput.value) return;
  commandStatus.value = `Command running: ${commandInput.value}`;
  logTerminal(`> ${commandInput.value}`);
  const value = commandInput.value.trim().toLowerCase();
  if (value.startsWith('save')) {
    saveCurrentFile();
    logTerminal('Command: save executed', 'success');
  } else if (value.startsWith('download')) {
    downloadWorkspace();
    logTerminal('Command: download executed', 'success');
  } else if (value.startsWith('preview')) {
    openBrowserPreview();
    logTerminal('Command: preview executed', 'success');
  } else if (value.startsWith('restart')) {
    restartApp();
    logTerminal('Command: restart executed', 'info');
  } else if (value.startsWith('shell ') || value.startsWith('powershell ')) {
    const shellCode = commandInput.value.replace(/^(shell|powershell)\s+/i, '');
    await runShell(shellCode);
  } else {
    logTerminal(`Unknown command: ${commandInput.value}`, 'error');
  }
  commandStatus.value = 'Ready';
  commandInput.value = ''; 
};

onMounted(async () => {
  await fileStore.loadFiles();
  const first = fileStore.getFileNames()[0];
  if (editorContainer.value) {
      if (codeColor.value === 'custom') {
        defineCustomEditorTheme();
      }
      editor = monaco.editor.create(editorContainer.value, {
        value: '',
        language: 'javascript',
        theme: codeColor.value === 'custom' ? 'custom-rgb' : codeColor.value,
      fontSize: fontSize.value,
      minimap: { enabled: minimap.value },
      scrollbar: { vertical: 'visible', horizontal: 'visible' },
      tabSize: tabSize.value,
      insertSpaces: true
    });

    registerCompletionProviders();

    editor.onDidChangeModelContent(() => {
      if (fileStore.currentFile) {
        fileStore.saveFile(fileStore.currentFile, editor.getValue());
      }
    });

    await fileStore.loadFiles();
    const first = fileStore.getFileNames()[0];
    if (first) await openFile(first);
  }
});
</script>

<style scoped>
.editor-app {
  display: flex;
  height: 100vh;
  background: var(--bg-primary);
  overflow: hidden;
}
.activity-bar {
  width: 60px;
  background: #07110f;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  gap: 12px;
}
.activity-bar .icon {
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 0;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease, color 0.2s ease;
}
.activity-bar .icon.logo {
  width: 44px;
  height: 44px;
  margin-bottom: 8px;
  background: transparent;
  border-radius: 0;
  font-size: 20px;
  font-weight: 900;
  color: #ffffff;
}
.activity-bar .logo-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
.activity-bar .activity-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.activity-bar .icon:hover {
  margin-bottom: 6px;
}
.activity-bar .icon:hover {
  color: #ffffff;
  background: rgba(0, 255, 150, 0.14);
}
.top-row,
.main-icons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
}
.activity-bar .activity-spacer {
  flex: 1;
}
.sidebar {
  width: 0;
  background: radial-gradient(circle at top left, rgba(255,255,255,0.12), transparent 45%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.88), rgba(0, 0, 0, 0.95));
  border-right: none;
  box-shadow: none;
  overflow: hidden;
  transition: width 0.2s ease;
}
.sidebar.open {
  width: 260px;
}
.pane-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 16px;
  border-bottom: none;
  color: #ffffff;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}
.pane-header button {
  border: none;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  padding: 6px;
}
.pane-content {
  padding: 16px;
  overflow-y: auto;
  height: calc(100vh - 78px);
}
.pane-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
.pane-actions button {
  flex: 1;
  padding: 10px 12px;
  border: none;
  border-radius: 0;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
}
.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  margin-bottom: 10px;
  border-radius: 0;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background 0.2s ease;
  background: rgba(255, 255, 255, 0.02);
}
.file-item:hover {
  background: rgba(0, 255, 150, 0.08);
}
.file-item.active {
  background: rgba(0, 255, 150, 0.14);
  color: #ffffff;
}
.file-meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.file-name {
  font-weight: 600;
}
.file-path {
  font-size: 12px;
  color: #8ff2a9;
}
.search-box input,
.scm-panel textarea {
  width: 100%;
  border-radius: 0;
  border: 1px solid rgba(0, 255, 150, 0.16);
  background: rgba(0, 0, 0, 0.65);
  color: #f5fff5;
  padding: 10px 12px;
}
.settings-panel {
  position: fixed;
  top: 70px;
  right: 28px;
  width: min(760px, calc(100vw - 64px));
  max-height: calc(100vh - 96px);
  background: rgba(10, 14, 16, 0.98);
  border: 1px solid rgba(0, 255, 150, 0.18);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.45);
  border-radius: 0;
  overflow: hidden;
  z-index: 22;
  animation: slideIn 0.18s ease-out;
}
@keyframes slideIn {
  from { opacity: 0; transform: translateX(16px) scale(0.98); }
  to { opacity: 1; transform: translateX(0) scale(1); }
}
.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  padding: 24px 28px 14px;
  border-bottom: 1px solid rgba(0, 255, 150, 0.12);
}
.panel-title {
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
}
.panel-subtitle {
  margin-top: 6px;
  color: #9cff9c;
  font-size: 13px;
  line-height: 1.5;
}
.close-btn {
  border: none;
  background: rgba(255, 255, 255, 0.06);
  color: #d9fff5;
  padding: 10px 14px;
  border-radius: 0;
  cursor: pointer;
}
.settings-grid-wide {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  padding: 18px 28px 0;
}
.settings-card {
  background: rgba(0, 0, 0, 0.42);
  border: 1px solid rgba(0, 255, 150, 0.12);
  border-radius: 0;
  padding: 18px;
}
.card-title {
  margin-bottom: 14px;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
}
.settings-grid {
  display: grid;
  gap: 14px;
}
.settings-grid label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: #d3ffda;
}
.settings-grid input,
.settings-grid select {
  width: 100%;
  border-radius: 0;
  border: 1px solid rgba(0, 255, 150, 0.16);
  background: rgba(0, 0, 0, 0.6);
  color: #f5fff5;
  padding: 10px 12px;
}
.checkbox-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: rgba(255, 255, 255, 0.03);
  padding: 12px 14px;
  border-radius: 0;
}
.checkbox-row span {
  color: #d3ffda;
  font-size: 14px;
}
.ai-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 18px;
}
.ai-actions button {
  flex: 1;
  min-width: 120px;
}
.ai-status {
  color: #9cff9c;
  font-size: 13px;
}
.settings-note {
  padding: 16px 28px 0;
  color: #8cff9c;
  font-size: 13px;
  line-height: 1.6;
}
.settings-actions {
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  padding: 18px 28px 22px;
}
.apply-btn,
.secondary-btn {
  border: none;
  border-radius: 0;
  padding: 12px 18px;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}
.apply-btn {
  background: linear-gradient(135deg, #00ffb3, #12c57a);
  color: #08110c;
  font-weight: 700;
}
.secondary-btn {
  background: rgba(255, 255, 255, 0.07);
  color: #d9ffda;
}
.apply-btn:hover,
.secondary-btn:hover {
  transform: translateY(-1px);
}
.search-results,
.extensions-list,
.scm-panel {
  margin-top: 14px;
}
.search-result,
.extension-card {
  border: 1px solid rgba(0, 255, 150, 0.16);
  border-radius: 0;
  padding: 12px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.02);
}
.extension-card p {
  margin: 6px 0 0;
  color: #b5ffb9;
  font-size: 13px;
}
.extension-card button,
.scm-panel button {
  border: none;
  border-radius: 0;
  padding: 10px 14px;
  background: rgba(0, 255, 150, 0.16);
  color: #ffffff;
  cursor: pointer;
}
.scm-panel button {
  width: 100%;
  margin-top: 12px;
}
.status {
  color: #9cff9c;
  font-size: 13px;
  margin-top: 12px;
}
.activity-bar .icon svg {
  width: 20px;
  height: 20px;
  fill: currentColor;
}
.sidebar {
  width: 0;
  background: radial-gradient(circle at top left, rgba(0, 255, 150, 0.12), transparent 45%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.88), rgba(0, 0, 0, 0.95));
  border-right: 1px solid rgba(0, 255, 150, 0.18);
  box-shadow: inset -4px 0 24px rgba(0, 255, 150, 0.15);
  overflow: hidden;
  transition: width 0.2s ease;
}
.sidebar.open {
  width: 260px;
}
.sidebar .sidebar-brand {
  padding: 22px 18px 10px;
  color: #c7ffcf;
}
.sidebar .brand-label {
  display: block;
  font-size: 12px;
  letter-spacing: 0.18em;
  color: #74ff92;
}
.sidebar .brand-pulse {
  display: block;
  margin-top: 6px;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 18px;
  border-bottom: 1px solid rgba(0, 255, 150, 0.12);
  color: #9cff9c;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.08em;
}
.header button {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 0;
  background: rgba(0, 255, 150, 0.08);
  color: var(--text-bright);
  cursor: pointer;
}
.files {
  padding: 10px 0;
  height: calc(100vh - 260px);
  overflow-y: auto;
}
.status {
  color: #9cff9c;
  text-align: center;
  padding: 18px 12px;
}
.sidebar-footer {
  display: flex;
  justify-content: center;
  gap: 12px;
  padding: 14px 18px;
  border-top: 1px solid rgba(0, 255, 150, 0.12);
}
.footer-icon {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 0;
  background: rgba(0, 255, 150, 0.08);
  color: #9cff9c;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease;
}
.footer-icon:hover {
  background: rgba(0, 255, 150, 0.18);
}
.footer-icon svg {
  width: 20px;
  height: 20px;
  fill: currentColor;
}
.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  margin: 0 12px 6px;
  border-radius: 0;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background 0.2s ease;
}
.file-item:hover,
.file-item.active {
  background: var(--bg-hover);
  color: var(--text-bright);
}
.file-link {
  flex: 1;
  text-align: left;
  background: none;
  border: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.delete {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 0;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}
.delete:hover { color: #ff6b6b; }
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.menu-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  gap: 10px;
  color: #ffffff;
  border-bottom: none;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(12px);
}
.menu-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.22em;
  color: #ffffff;
}
.brand-mark {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  font-weight: 800;
  color: #ffffff;
}
.menu-items {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.menu-items span {
  cursor: pointer;
  transition: color 0.2s ease;
}
.menu-items span:hover {
  color: #ffffff;
}
.menu-actions {
  display: flex;
  gap: 10px;
}
.menu-actions button {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 0;
  background: transparent;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.14s ease, background 0.14s ease;
}
.menu-actions button:hover {
  background: rgba(0, 255, 135, 0.14);
  transform: translateY(-1px);
}
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-bottom: none;
  gap: 8px;
  background: rgba(0, 0, 0, 0.35);
  flex-wrap: nowrap;
  overflow-x: auto;
}
.info {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 13px;
  flex-shrink: 0;
}
.actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
  overflow-x: auto;
}
.actions button {
  margin-left: 0;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 0;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex: 0 0 auto;
  transition: background 0.2s ease, transform 0.2s ease;
}
.actions button svg {
  width: 18px;
  height: 18px;
}
.actions button:hover { background: rgba(255, 255, 255, 0.16); transform: translateY(-1px); }
.actions button:disabled { opacity: 0.4; cursor: not-allowed; }
.tab-bar {
  position: sticky;
  top: 0;
  z-index: 5;
  background: rgba(0, 0, 0, 0.45);
  border-bottom: none;
  padding: 10px 16px;
}
.tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
}
.tab {
  padding: 10px 16px;
  border-radius: 0;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 12px;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}
.tab:hover,
.tab.active {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  transform: translateY(-1px);
}
.tab.add {
  min-width: 38px;
  text-align: center;
}
.workspace-grid {
  display: grid;
  grid-template-columns: 1.9fr minmax(220px, 280px);
  gap: 10px;
  flex: 1;
  min-height: 0;
  padding: 10px;
  overflow: hidden;
}
.editor-area {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  border-radius: 0;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.55);
  border: none;
  box-shadow: none;
}
.right-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  width: 260px;
  min-height: 0;
  max-height: calc(100vh - 150px);
  overflow: auto;
  border-radius: 0;
  background: rgba(0, 0, 0, 0.42);
  border: none;
  box-shadow: none;
}
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
  padding-bottom: 6px;
  border-bottom: none;
}
.panel-header button {
  border: none;
  background: transparent;
  color: #ffffff;
  border-radius: 0;
  width: 36px;
  height: 36px;
  cursor: pointer;
}
.panel-message {
  color: #ffffff;
  font-size: 14px;
  line-height: 1.7;
}
.panel-actions,
.symbol-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.panel-actions button {
  flex: 1 1 45%;
  border: none;
  border-radius: 0;
  padding: 10px 12px;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
}
.panel-actions button:hover {
  background: rgba(0, 255, 135, 0.14);
}
.panel-section {
  background: rgba(0, 0, 0, 0.32);
  border: 1px solid rgba(0, 255, 135, 0.12);
  border-radius: 0;
  padding: 14px;
}
.section-title {
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 11px;
  color: var(--accent);
  margin-bottom: 10px;
}
.symbol-row {
  justify-content: space-between;
  padding: 10px 0;
  color: var(--text-bright);
  border-top: 1px solid rgba(0, 255, 135, 0.08);
}
.symbol-row:first-child {
  border-top: none;
}
.minimap-preview {
  height: 120px;
  border-radius: 0;
  background: linear-gradient(180deg, rgba(0, 255, 135, 0.08), transparent 70%);
}
.command-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.35);
  border-top: 1px solid rgba(0, 255, 135, 0.12);
}
.command-bar input {
  flex: 1;
  min-width: 220px;
  padding: 10px 14px;
  border-radius: 0;
  border: 1px solid rgba(0, 255, 135, 0.16);
  background: rgba(0, 0, 0, 0.45);
  color: var(--text-primary);
}
.command-bar button {
  padding: 10px 16px;
  border: 1px solid rgba(0, 255, 135, 0.18);
  border-radius: 0;
  background: rgba(0, 255, 135, 0.12);
  color: var(--text-primary);
  cursor: pointer;
}
.command-status {
  color: var(--text-secondary);
  font-size: 13px;
}
.preview-panel {
  margin: 0 16px 10px;
  border: 1px solid rgba(0, 255, 135, 0.18);
  border-radius: 0;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.55);
  max-height: 28vh;
}
.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0, 255, 135, 0.12);
  color: var(--text-secondary);
}
.preview-header button {
  border: none;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}
.preview-frame {
  width: 100%;
  min-height: 160px;
  max-height: 28vh;
  border: none;
}
.editor { flex: 1; min-height: 0; }
.terminal {
  height: 0;
  background: rgba(0, 0, 0, 0.65);
  border-top: 1px solid rgba(0, 255, 135, 0.18);
  overflow: hidden;
  transition: height 0.2s ease;
}
.terminal.open { height: 260px; }
.term-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  border-bottom: 1px solid rgba(0, 255, 135, 0.14);
  color: #9cff9c;
}
.term-header button {
  border: none;
  background: transparent;
  color: #9cff9c;
  cursor: pointer;
}
.terminal-tabs {
  display: flex;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(0, 255, 135, 0.04);
  border-bottom: 1px solid rgba(0, 255, 135, 0.12);
}
.terminal-tabs button {
  flex: 1;
  padding: 8px 10px;
  border-radius: 0;
  border: 1px solid rgba(0, 255, 135, 0.1);
  background: rgba(0, 255, 135, 0.04);
  color: #98ffb3;
  font-size: 11px;
  letter-spacing: 0.08em;
  cursor: pointer;
}
.terminal-tabs button.active {
  background: rgba(0, 255, 135, 0.16);
  color: #e6ffea;
  border-color: rgba(0, 255, 135, 0.24);
}
.term-body {
  padding: 14px;
  height: calc(100% - 84px);
  overflow-y: auto;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: #d4ffd4;
  line-height: 1.5;
  white-space: pre-wrap;
}
.term-line {
  margin-bottom: 8px;
}
.term-info {
  color: #d4ffd4;
}
.term-success {
  color: #8cff8a;
}
.term-error {
  color: #ff6b6b;
}
.term-warning {
  color: #ffd46b;
}
</style>
