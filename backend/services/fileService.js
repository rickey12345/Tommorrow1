import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const FILES_FILE = path.join(DATA_DIR, 'files.json');

fs.ensureDirSync(DATA_DIR);
let files = [];

try {
  if (fs.existsSync(FILES_FILE)) {
    files = JSON.parse(fs.readFileSync(FILES_FILE, 'utf-8'));
  } else {
    fs.writeFileSync(FILES_FILE, JSON.stringify(files, null, 2));
  }
} catch {}

const save = () => fs.writeFileSync(FILES_FILE, JSON.stringify(files, null, 2));

export const fileService = {
  getAllFiles: async (userId) => files.filter(f => f.userId === userId),
  getFile: async (id, userId) => files.find(f => f.id === id && f.userId === userId) || null,
  createFile: async (data, userId) => {
    const file = {
      id: uuidv4(),
      userId,
      name: data.name || 'untitled',
      content: data.content || '',
      language: data.language || 'plaintext',
      path: data.path || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    files.push(file);
    save();
    return file;
  },
  updateFile: async (id, updates, userId) => {
    const idx = files.findIndex(f => f.id === id && f.userId === userId);
    if (idx === -1) return null;
    files[idx] = { ...files[idx], ...updates, updatedAt: new Date().toISOString() };
    save();
    return files[idx];
  },
  deleteFile: async (id, userId) => {
    const idx = files.findIndex(f => f.id === id && f.userId === userId);
    if (idx === -1) return false;
    files.splice(idx, 1);
    save();
    return true;
  }
};