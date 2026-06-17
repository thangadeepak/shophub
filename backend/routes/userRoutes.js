import express from 'express';
import {
  authUser,
  registerUser,
  getUsers,
  toggleBlockUser,
  googleLogin,
  sendOTPController,
  verifyOTPController,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', registerUser);
router.post('/login', authUser);
router.post('/google-login', googleLogin);
router.post('/send-otp', sendOTPController);
router.post('/verify-otp', verifyOTPController);
router.get('/', protect, admin, getUsers);
router.put('/:id/block', protect, admin, toggleBlockUser);

export default router;
