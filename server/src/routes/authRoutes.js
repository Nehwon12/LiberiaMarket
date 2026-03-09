import { Router } from 'express';
import { login, register, socialLogin } from '../controllers/authController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/social-login', socialLogin);

export default router;
