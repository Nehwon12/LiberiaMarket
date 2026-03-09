import { Router } from 'express';
import {
  getPendingAds,
  getUsers,
  removeAd,
  toggleVerification,
  updateAdStatus,
} from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();

router.get('/ads/pending', protect, adminOnly, getPendingAds);
router.patch('/ads/:id/status', protect, adminOnly, updateAdStatus);
router.delete('/ads/:id', protect, adminOnly, removeAd);
router.get('/users', protect, adminOnly, getUsers);
router.patch('/users/:id/verify', protect, adminOnly, toggleVerification);

export default router;
