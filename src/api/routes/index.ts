import { Router } from 'express';
import authRoutes from './auth.routes';
import usersRoutes from './users.routes';

const router = Router();

// Configure rotas
router.use('/auth', authRoutes);
router.use('/users', usersRoutes);

export default router;
