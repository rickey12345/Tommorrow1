import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

fs.ensureDirSync(DATA_DIR);

let users = [];

try {
    if (fs.existsSync(USERS_FILE)) {
        users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
    } else {
        const salt = bcrypt.genSaltSync(10);
        users = [{
            id: '1',
            username: 'admin',
            email: 'admin@example.com',
            password: bcrypt.hashSync('password123', salt)
        }];
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
        console.log('✅ Created default user: admin / password123');
    }
} catch { }

const save = () => fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

export const userService = {
    findByUsername: async (username) => users.find(u => u.username === username) || null,
    findByEmail: async (email) => users.find(u => u.email === email) || null,
    findById: async (id) => users.find(u => u.id === id) || null,
    create: async (data) => {
        const { username, email, password } = data;
        if (users.find(u => u.username === username)) throw new Error('Username taken');
        if (users.find(u => u.email === email)) throw new Error('Email taken');
        const salt = bcrypt.genSaltSync(10);
        const user = {
            id: Date.now().toString(),
            username,
            email,
            password: bcrypt.hashSync(password, salt)
        };
        users.push(user);
        save();
        return user;
    }
};