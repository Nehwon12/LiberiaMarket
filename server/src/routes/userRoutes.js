import { Router } from 'express';
import { getDashboardStats, getProfile, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/me', protect, getProfile);
router.patch('/me', protect, updateProfile);
router.get('/dashboard', protect, getDashboardStats);

export default router;
