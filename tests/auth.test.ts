import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import express from 'express';
import apiRoutes from '../src/api/routes';

const app = express();
app.use(express.json());
app.use('/api', apiRoutes);

describe('Auth API /api/auth', () => {
  let token = '';
  const testUser = {
    name: 'Test Runner',
    email: `test-${Date.now()}@api.com`,
    password: 'password123'
  };

  it('deve registrar um novo usuário (POST /api/auth/register)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user.email).toBe(testUser.email);
  });

  it('não deve registrar com dados em falta ou falhos (POST /api/auth/register)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'email_invalido' });
    
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Dados inválidos');
  });

  it('deve logar um usuário com credenciais certas (POST /api/auth/login)', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        password: testUser.password
      });
    
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    token = res.body.token; // save token for protected routes testing
  });

  it('deve falhar com senha incorreta', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        password: 'wrongpassword'
      });
    
    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Credenciais inválidas');
  });

  it('deve pegar o perfil através de uma rota protegida (GET /api/users/me)', async () => {
    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${token}`);
    
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe(testUser.email);
    expect(res.body.user).not.toHaveProperty('password');
  });

  it('deve retornar não autorizado ao tentar acessar sem token (GET /api/users/me)', async () => {
    const res = await request(app)
      .get('/api/users/me');
    
    expect(res.status).toBe(401);
  });
});
