import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.join(__dirname, '../../workspaces');

function getUserWorkspace(userId) {
  const ws = path.join(WORKSPACE, userId);
  fs.ensureDirSync(ws);
  return ws;
}

function getSafePath(userId, filePath) {
  const base = getUserWorkspace(userId);
  const resolved = path.resolve(base, filePath);
  if (!resolved.startsWith(base)) throw new Error('Forbidden');
  return resolved;
}

export const listFiles = (req, res) => {
  const base = getUserWorkspace(req.user.id);
  const files = [];
  const walk = (dir) => {
    const entries = fs.readdirSync(dir);
    for (const entry of entries) {
      const full = path.join(dir, entry);
      const rel = path.relative(base, full);
      const stat = fs.statSync(full);
      files.push({ name: entry, path: rel, type: stat.isDirectory() ? 'folder' : 'file', size: stat.size });
    }
  };
  walk(base);
  res.json({ files });
};

export const getFile = (req, res) => {
  const safe = getSafePath(req.user.id, req.params.path);
  if (!fs.existsSync(safe)) return res.status(404).json({ success: false });
  res.json({ content: fs.readFileSync(safe, 'utf-8') });
};

export const saveFile = (req, res) => {
  const { path: filePath, content } = req.body;
  const safe = getSafePath(req.user.id, filePath);
  fs.ensureDirSync(path.dirname(safe));
  fs.writeFileSync(safe, content, 'utf-8');
  res.json({ success: true });
};

export const createFile = (req, res) => {
  const { path: filePath, content = '' } = req.body;
  const safe = getSafePath(req.user.id, filePath);
  fs.ensureDirSync(path.dirname(safe));
  fs.writeFileSync(safe, content, 'utf-8');
  res.json({ success: true });
};

export const deleteFile = (req, res) => {
  const safe = getSafePath(req.user.id, req.params.path);
  if (!fs.existsSync(safe)) return res.status(404).json({ success: false });
  fs.removeSync(safe);
  res.json({ success: true });
};