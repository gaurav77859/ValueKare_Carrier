// src/routes/authRoutes.ts
import { Router } from 'express';
import {
  login,
  getMe,
  updateProfile,
  changePassword,
  createAdmin,
  getAllAdmins,
  deleteAdmin,
} from '../controllers/authController';
import { protect, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.post('/login', login);

// Protected routes (require login)
router.use(protect);

router.get('/me', getMe);
router.patch('/profile', updateProfile);
router.patch('/change-password', changePassword);

// Super admin only routes
router.post('/admins', authorize('super_admin'), createAdmin);
router.get('/admins', authorize('super_admin'), getAllAdmins);
router.delete('/admins/:id', authorize('super_admin'), deleteAdmin);

export default router;