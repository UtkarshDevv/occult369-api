import express from 'express';
import { generateReport } from '../controllers/numerologyController.js';

const router = express.Router();

router.post('/report', generateReport);

export default router;