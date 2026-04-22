import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { fail } from '../utils/http.js';

export async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return fail(res, 'Token não enviado.', 401);
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, env.jwtSecret);
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      include: { company: true }
    });

    if (!user) return fail(res, 'Usuário não encontrado.', 401);

    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      companyId: user.companyId,
      company: user.company
    };

    next();
  } catch {
    return fail(res, 'Token inválido.', 401);
  }
}
