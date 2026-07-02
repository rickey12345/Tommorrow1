import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USERS_FILE = path.join(__dirname, '../data/users.json');
fs.ensureDirSync(path.dirname(USERS_FILE));
const SECRET = 'secret';

const getUsers = () => { try { return JSON.parse(fs.readFileSync(USERS_FILE)); } catch { return []; } };
const saveUsers = (u) => fs.writeFileSync(USERS_FILE, JSON.stringify(u, null, 2));

export const register = (req, res) => {
  const { username, email, password } = req.body;
  const users = getUsers();
  if (users.find(u => u.username === username)) return res.status(400).json({ message: 'Username taken' });
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Email taken' });
  const hashed = bcrypt.hashSync(password, 10);
  const user = { id: Date.now().toString(), username, email, password: hashed };
  users.push(user);
  saveUsers(users);
  const token = jwt.sign({ id: user.id, username }, SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: user.id, username, email } });
};

export const login = (req, res) => {
  const { username, password } = req.body;
  const users = getUsers();
  const user = users.find(u => u.username === username);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, username }, SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, username, email: user.email } });
};

export const profile = (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ user: { id: user.id, username: user.username, email: user.email, description: user.description || '', avatarUrl: user.avatarUrl || '', achievements: user.achievements || [] } });
};

export const updateProfile = (req, res) => {
  const { description = '', avatarUrl = '', achievements = [] } = req.body;
  const users = getUsers();
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  users[idx] = { ...users[idx], description, avatarUrl, achievements };
  saveUsers(users);
  const user = users[idx];
  res.json({ user: { id: user.id, username: user.username, email: user.email, description: user.description, avatarUrl: user.avatarUrl, achievements: user.achievements || [] } });
};