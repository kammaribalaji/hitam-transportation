import { Router } from 'express'
import { login, getMe, changePassword } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import { attachNotificationHelpers } from '../middleware/notificationMiddleware.js';

const router = Router();

router.post('/login', attachNotificationHelpers, login);
router.get('/me', protect, getMe);
router.put('/change-password', protect, changePassword);

export default router;
