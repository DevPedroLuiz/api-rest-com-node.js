import { Router } from 'express';
import { usersController } from '../controllers/users.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Usuários
 *   description: Endpoints para gerenciamento de usuários
 */

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Retorna os dados do usuário logado
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dados do perfil atual
 *       401:
 *         description: Token inválido ou não fornecido
 */
router.get('/me', authenticate, usersController.getProfile);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Lista todos os usuários cadastrados
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Array contendo lista de usuários (sem senha)
 *       401:
 *         description: Token inválido ou não fornecido
 */
router.get('/', authenticate, usersController.listAll);

export default router;
