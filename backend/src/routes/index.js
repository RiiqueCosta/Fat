import { Router } from 'express';
import authRoutes from './authRoutes.js';
import clientRoutes from './clientRoutes.js';
import invoiceRoutes from './invoiceRoutes.js';
import estimateRoutes from './estimateRoutes.js';
import expenseRoutes from './expenseRoutes.js';
import reportRoutes from './reportRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/clients', authMiddleware, clientRoutes);
router.use('/invoices', authMiddleware, invoiceRoutes);
router.use('/estimates', authMiddleware, estimateRoutes);
router.use('/expenses', authMiddleware, expenseRoutes);
router.use('/reports', authMiddleware, reportRoutes);
router.use('/settings', authMiddleware, settingsRoutes);

export default router;
