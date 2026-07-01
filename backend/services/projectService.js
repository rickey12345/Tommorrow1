import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');

fs.ensureDirSync(DATA_DIR);
let projects = [];

try {
  if (fs.existsSync(PROJECTS_FILE)) {
    projects = JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf-8'));
  } else {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
  }
} catch {}

const save = () => fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));

export const projectService = {
  getAllProjects: async (userId) => projects.filter(p => p.userId === userId),
  getProject: async (id, userId) => projects.find(p => p.id === id && p.userId === userId) || null,
  createProject: async (data, userId) => {
    const project = {
      id: uuidv4(),
      userId,
      name: data.name || 'Untitled Project',
      description: data.description || '',
      language: data.language || 'javascript',
      files: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    projects.push(project);
    save();
    return project;
  },
  updateProject: async (id, updates, userId) => {
    const idx = projects.findIndex(p => p.id === id && p.userId === userId);
    if (idx === -1) return null;
    projects[idx] = { ...projects[idx], ...updates, updatedAt: new Date().toISOString() };
    save();
    return projects[idx];
  },
  deleteProject: async (id, userId) => {
    const idx = projects.findIndex(p => p.id === id && p.userId === userId);
    if (idx === -1) return false;
    projects.splice(idx, 1);
    save();
    return true;
  }
};