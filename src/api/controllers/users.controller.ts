import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export const usersController = {
  async getProfile(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Não autorizado' });
        return;
      }

      const user = await userService.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'Usuário não encontrado' });
        return;
      }

      const { password: _, ...userProfile } = user;
      res.status(200).json({ user: userProfile });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar perfil' });
    }
  },

  async listAll(req: AuthRequest, res: Response): Promise<void> {
    try {
      const users = await userService.getAll();
      res.status(200).json({ users });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao listar usuários' });
    }
  }
};
