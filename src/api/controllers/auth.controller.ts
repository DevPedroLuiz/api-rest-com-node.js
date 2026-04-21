import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userService } from '../services/user.service';

const JWT_SECRET = process.env.JWT_SECRET || 'jwt_secret_desenvolvimento';
const JWT_EXPIRES_IN = '1h';

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password } = req.body;

      const existingUser = await userService.findByEmail(email);
      if (existingUser) {
        res.status(409).json({ error: 'E-mail já está em uso' });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = await userService.create({ name, email, password: hashedPassword });

      const { password: _, ...userWithoutPassword } = newUser;
      
      const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

      res.status(201).json({
        message: 'Usuário registrado com sucesso',
        user: userWithoutPassword,
        token
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao registrar usuário' });
    }
  },

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      const user = await userService.findByEmail(email);
      if (!user || !user.password) {
        res.status(401).json({ error: 'Credenciais inválidas' });
        return;
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        res.status(401).json({ error: 'Credenciais inválidas' });
        return;
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
      const { password: _, ...userWithoutPassword } = user;

      res.status(200).json({
        message: 'Login bem-sucedido',
        user: userWithoutPassword,
        token
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao realizar login' });
    }
  }
};
