import express from 'express';
import {
  authUser,
  registerUser,
  getUsers,
  toggleBlockUser,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', registerUser);
router.post('/login', authUser);
router.get('/', protect, admin, getUsers);
router.put('/:id/block', protect, admin, toggleBlockUser);

export default router;
