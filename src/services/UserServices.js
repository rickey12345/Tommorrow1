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
        const data = fs.readFileSync(USERS_FILE, 'utf-8');
        users = JSON.parse(data);
        console.log(`✅ Loaded ${users.length} users`);
    } else {
        // Create default admin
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
} catch (err) {
    console.warn('⚠️ Could not load users, starting fresh');
    users = [];
}

const save = () => {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

export const userService = {
    findByUsername: async (username) => {
        return users.find(u => u.username === username) || null;
    },
    findByEmail: async (email) => {
        return users.find(u => u.email === email) || null;
    },
    findById: async (id) => {
        return users.find(u => u.id === id) || null;
    },
    create: async (data) => {
        const { username, email, password } = data;
        if (users.find(u => u.username === username)) throw new Error('Username already taken');
        if (users.find(u => u.email === email)) throw new Error('Email already taken');
        const salt = bcrypt.genSaltSync(10);
        const newUser = {
            id: Date.now().toString(),
            username,
            email,
            password: bcrypt.hashSync(password, salt)
        };
        users.push(newUser);
        save();
        return newUser;
    }
};