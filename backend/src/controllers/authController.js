import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { fail, ok } from '../utils/http.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  companyName: z.string().min(2)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

function signToken(user) {
  return jwt.sign({ userId: user.id }, env.jwtSecret, { expiresIn: '7d' });
}

export async function register(req, res) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());

  const { name, email, password, companyName } = parsed.data;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return fail(res, 'E-mail já cadastrado.', 409);

  const company = await prisma.company.create({ data: { name: companyName, currency: 'BRL' } });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, companyId: company.id },
    include: { company: true }
  });

  const token = signToken(user);
  return ok(res, { token, user: { id: user.id, name: user.name, email: user.email, company: user.company } }, 201);
}

export async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email }, include: { company: true } });
  if (!user) return fail(res, 'Credenciais inválidas.', 401);

  const match = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!match) return fail(res, 'Credenciais inválidas.', 401);

  const token = signToken(user);
  return ok(res, { token, user: { id: user.id, name: user.name, email: user.email, company: user.company } });
}

export async function me(req, res) {
  return ok(res, { user: req.user });
}
