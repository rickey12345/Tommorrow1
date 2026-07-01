import express from 'express';
import { listExtensions, installExtension, uninstallExtension } from '../controllers/extensionController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, listExtensions);
router.post('/install', authenticate, installExtension);
router.delete('/:id', authenticate, uninstallExtension);

export default router;