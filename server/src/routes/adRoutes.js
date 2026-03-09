import { Router } from 'express';
import {
  createAd,
  getAdById,
  getAds,
  getFavoriteAds,
  getMyAds,
  promoteAd,
  toggleFavorite,
} from '../controllers/adController.js';
import { adminOnly, protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.get('/', getAds);
router.get('/mine', protect, getMyAds);
router.get('/favorites', protect, getFavoriteAds);
router.get('/admin/all', protect, adminOnly, (req, res, next) => {
  req.query.status = req.query.status || 'pending';
  next();
}, getAds);
router.get('/:id', getAdById);

router.post('/', protect, upload.array('images', 8), createAd);
router.patch('/:id/promote', protect, promoteAd);
router.post('/:id/favorite', protect, toggleFavorite);

export default router;
