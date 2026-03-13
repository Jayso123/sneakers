import express from 'express';
import { getUserProfile, saveQuizResults } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.post('/quiz', protect, saveQuizResults);

export default router;
