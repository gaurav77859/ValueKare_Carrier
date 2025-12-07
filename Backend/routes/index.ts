// src/routes/index.ts
import { Router } from 'express';
import authRoutes from '../routes/authRoutes';
import publicRoutes from '../routes/publicRoutes';
import adminRoutes from '../routes/adminRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/public', publicRoutes);
router.use('/admin', adminRoutes);

export default router;