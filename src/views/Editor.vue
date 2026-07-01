<template>
  <div class="editor-app">
    <div class="activity-bar">
      <button @click="toggleSidebar" title="Explorer">
        <svg viewBox="0 0 24 24"><path d="M4 4h6l2 2h8v14H4V4z"/></svg>
      </button>
      <button @click="toggleTerminal" title="Terminal">
        <svg viewBox="0 0 24 24"><path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h6v2H7v-2zm0 4h10v2H7v-2z"/></svg>
      </button>
      <button @click="runCode" title="Run code">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </button>
      <button @click="$router.push('/profile')" title="Profile">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </button>
    </div>

    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="sidebar-brand">
        <span class="brand-label">MATRIX</span>
        <span class="brand-pulse">NEON CODE</span>
      </div>
      <div class="sidebar-notice">
        <p>OPEN • GO • RUN</p>
        <p>TERMINAL • SELECTION • FILES</p>
        <p>EDIT • VIEW</p>
      </div>
      <div class="header">
        <span>Explorer</span>
        <button @click="createFile" title="New file">
          <svg viewBox="0 0 24 24"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>
      <div class="files">
        <div v-if="fileStore.loading" class="status">Loading files...</div>
        <div v-else-if="fileStore.files.length === 0" class="status">No files yet</div>
        <div
          v-else
          v-for="file in fileStore.files"
          :key="file.path || file.name"
          class="file-item"
          :class="{ active: file.path === fileStore.currentFile }"
        >
          <button class="file-link" @click="openFile(file.path || file.name)">
            {{ file.name }}
            <span v-if="getFileExt(file.name)" class="file-ext">{{ getFileExt(file.name) }}</span>
          </button>
          <button class="delete" @click.stop="deleteFile(file)">
            <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      </div>
    </aside>

    <main class="main">
      <div class="topbar">
        <div class="info">
          <strong>{{ currentFileLabel }}</strong>
          <span v-if="fileStore.currentFile">• Auto-save enabled</span>
          <span v-else>Open a file to begin</span>
        </div>
        <div class="actions">
          <button @click="createFile">New</button>
          <button @click="saveCurrentFile" :disabled="!fileStore.currentFile">Save</button>
          <button @click="openBrowserPreview" :disabled="!fileStore.currentFile">Preview</button>
          <button @click="downloadWorkspace" :disabled="!fileStore.currentFile">Download</button>
          <button @click="toggleSidebar">Toggle Sidebar</button>
          <button @click="toggleTerminal">Toggle Terminal</button>
          <button @click="toggleSettings">Settings</button>
        </div>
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
          <span>Editor Settings</span>
          <button @click="toggleSettings">Close</button>
        </div>
        <div class="settings-grid">
          <label>
            Theme
            <select v-model="theme">
              <option value="vs-dark">Dark</option>
              <option value="vs">Light</option>
            </select>
          </label>
          <label>
            Font Size
            <input type="number" min="10" max="24" v-model.number="fontSize" />
          </label>
          <label>
            Tab Size
            <input type="number" min="2" max="8" v-model.number="tabSize" />
          </label>
          <label>
            Minimap
            <input type="checkbox" v-model="minimap" />
          </label>
        </div>
        <button class="apply-btn" @click="applySettings">Apply</button>
      </div>

      <div ref="editorContainer" class="editor"></div>

      <section class="terminal" :class="{ open: terminalOpen }">
        <div class="term-header">
          <span>Terminal</span>
          <button @click="terminalOpen = false">
            <svg viewBox="0 0 24 24"><path d="M6 19l12-12M18 19L6 7"/></svg>
          </button>
        </div>
        <div class="term-body" ref="termBody"></div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useFileStore } from '../store/fileStore';
import { useEditorStore } from '../store/editorStore';
import * as monaco from 'monaco-editor';

const fileStore = useFileStore();
const editorStore = useEditorStore();
const editorContainer = ref(null);
const termBody = ref(null);
let editor = null;
const sidebarOpen = ref(true);
const terminalOpen = ref(false);
const settingsOpen = ref(false);
const terminalLogs = ref([]);
const commandInput = ref('');
const commandStatus = ref('Ready');
const previewHtml = ref('');
const theme = ref(editorStore.theme || 'vs-dark');
const fontSize = ref(editorStore.fontSize || 14);
const tabSize = ref(editorStore.tabSize || 2);
const minimap = ref(editorStore.minimap ?? true);

const currentFileLabel = computed(() => fileStore.currentFile || 'Untitled');
const currentFileType = computed(() => (fileStore.currentFile?.split('.').pop() || 'js').toLowerCase());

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

const updateTerminal = () => {
  if (!termBody.value) return;
  termBody.value.innerHTML = terminalLogs.value.map(line => `<div>${line}</div>`).join('');
  termBody.value.scrollTop = termBody.value.scrollHeight;
};

const logTerminal = (message) => {
  terminalLogs.value.push(message);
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

const applySettings = () => {
  if (!editor) return;
  monaco.editor.setTheme(theme.value);
  editor.updateOptions({ fontSize: fontSize.value, tabSize: tabSize.value, minimap: { enabled: minimap.value } });
  editorStore.updateSetting('theme', theme.value);
  editorStore.updateSetting('fontSize', fontSize.value);
  editorStore.updateSetting('tabSize', tabSize.value);
  editorStore.updateSetting('minimap', minimap.value);
  logTerminal('Settings applied.');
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

const runCode = () => {
  if (!editor) return;
  const code = editor.getValue();
  logTerminal('Running code...');
  try {
    const result = new Function(`try { ${code} } catch (e) { return 'Error: ' + e.message; }`)();
    logTerminal(result ?? 'Done');
  } catch (error) {
    logTerminal('[Error] ' + error.message);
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
  logTerminal(`Downloaded ${fileName}`);
};

const executeCommand = () => {
  if (!commandInput.value) return;
  commandStatus.value = `Command running: ${commandInput.value}`;
  logTerminal(`> ${commandInput.value}`);
  if (commandInput.value.toLowerCase().startsWith('save')) {
    saveCurrentFile();
    logTerminal('Command: save executed');
  } else if (commandInput.value.toLowerCase().startsWith('download')) {
    downloadWorkspace();
    logTerminal('Command: download executed');
  } else if (commandInput.value.toLowerCase().startsWith('preview')) {
    openBrowserPreview();
    logTerminal('Command: preview executed');
  } else if (commandInput.value.toLowerCase().startsWith('restart')) {
    restartApp();
    logTerminal('Command: restart executed');
  } else {
    logTerminal(`Unknown command: ${commandInput.value}`);
  }
  commandStatus.value = 'Ready';
  commandInput.value = ''; 
};

onMounted(async () => {
  await fileStore.loadFiles();
  const first = fileStore.getFileNames()[0];
  if (editorContainer.value) {
    editor = monaco.editor.create(editorContainer.value, {
      value: '',
      language: 'javascript',
      theme: theme.value,
      automaticLayout: true,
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
}
.activity-bar {
  width: 56px;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  gap: 12px;
}
.activity-bar button {
  width: 38px;
  height: 38px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 18px;
}
.activity-bar button:hover {
  color: var(--text-bright);
  background: rgba(255,255,255,0.04);
}
.sidebar {
  width: 0;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border);
  overflow: hidden;
  transition: width 0.2s ease;
}
.sidebar.open {
  width: 260px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid var(--border);
  color: var(--text-secondary);
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.08em;
}
.header button {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 10px;
  background: var(--bg-primary);
  color: var(--text-bright);
  cursor: pointer;
}
.files {
  padding: 10px 0;
  height: calc(100vh - 100px);
  overflow-y: auto;
}
.status {
  color: var(--text-secondary);
  text-align: center;
  padding: 18px 12px;
}
.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  margin: 0 12px 6px;
  border-radius: 12px;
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
  border-radius: 10px;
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
}
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  gap: 12px;
}
.info {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text-secondary);
  font-size: 13px;
}
.actions button {
  margin-left: 10px;
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  background: var(--border);
  color: var(--text-primary);
  cursor: pointer;
  transition: background 0.2s ease;
}
.actions button:hover { background: var(--bg-hover); }
.actions button:disabled { opacity: 0.5; cursor: not-allowed; }
.command-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background: rgba(255,255,255,0.02);
  border-bottom: 1px solid var(--border);
}
.command-bar input {
  flex: 1;
  min-width: 220px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--bg-secondary);
  color: var(--text-primary);
}
.command-bar button {
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  background: var(--accent);
  color: #000;
  cursor: pointer;
}
.command-status {
  color: var(--text-secondary);
  font-size: 13px;
}
.preview-panel {
  margin: 0 20px 14px;
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  background: var(--bg-secondary);
}
.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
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
  min-height: 240px;
  border: none;
}
.editor { flex: 1; min-height: 0; }
.terminal {
  height: 0;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  overflow: hidden;
  transition: height 0.2s ease;
}
.terminal.open { height: 220px; }
.term-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  border-bottom: 1px solid var(--border);
  color: var(--text-secondary);
}
.term-header button {
  border: none;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}
.term-body {
  padding: 14px;
  height: calc(100% - 44px);
  overflow-y: auto;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  white-space: pre-wrap;
}
</style>