import { Router } from 'express';
import { getMyChats, sendMessage, startOrGetChat } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/', protect, startOrGetChat);
router.get('/mine', protect, getMyChats);
router.post('/:chatId/messages', protect, sendMessage);

export default router;
