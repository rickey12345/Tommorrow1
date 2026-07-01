import express from 'express';
import { executeCode, getRuns, getRun, deleteRun } from '../controllers/runController.js';

const router = express.Router();

router.post('/execute', executeCode);
router.get('/', getRuns);
router.get('/:id', getRun);
router.delete('/:id', deleteRun);

export default router;