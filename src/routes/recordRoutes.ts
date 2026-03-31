import express from 'express';
import { uploadRecord, verifyRecord, getRecords, chatWithBot, getPendingRecords, getNotifications, getMyPatients } from '../controllers/recordController';
import { authenticate, authorizeRole } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = express.Router();

// Patient routes
router.post('/upload', authenticate, authorizeRole('patient'), upload.single('recordFile'), uploadRecord);
router.post('/chat', authenticate, authorizeRole('patient'), chatWithBot);
router.get('/notifications', authenticate, authorizeRole('patient'), getNotifications);

// Doctor routes
router.get('/my-patients', authenticate, authorizeRole('doctor'), getMyPatients);
router.get('/pending', authenticate, authorizeRole('doctor'), getPendingRecords);
router.put('/:recordId/verify', authenticate, authorizeRole('doctor'), verifyRecord);

// Shared
router.get('/', authenticate, getRecords);

export default router;
