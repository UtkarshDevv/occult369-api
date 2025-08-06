import express from 'express';
import { downloadFile, downloadReport } from '../controllers/downloadController.js';

const router = express.Router();

router.get('/download', downloadFile);
router.get('/report', downloadReport);

export default router;