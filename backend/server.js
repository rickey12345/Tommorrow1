import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import fileRoutes from './routes/file.js';
import runRoutes from './routes/runRoutes.js';
import { authenticate } from './middleware/auth.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/run', authenticate, runRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));
app.listen(3000, () => console.log('Server running on http://localhost:3000'));