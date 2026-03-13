import express from 'express';
import { getPersonalized, getColdStart, forceRefresh } from '../controllers/recommendation.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/personalized', protect, getPersonalized);
router.get('/cold-start', getColdStart);
router.post('/refresh', protect, forceRefresh);

export default router;
