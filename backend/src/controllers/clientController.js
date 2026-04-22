import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { fail, ok } from '../utils/http.js';

const clientSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  company: z.string().optional()
});

export async function listClients(req, res) {
  const search = req.query.search || '';
  const clients = await prisma.client.findMany({
    where: {
      companyId: req.user.companyId,
      OR: [
        { name: { contains: search } },
        { company: { contains: search } },
        { email: { contains: search } }
      ]
    },
    orderBy: { name: 'asc' }
  });

  return ok(res, clients);
}

export async function createClient(req, res) {
  const parsed = clientSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());

  const client = await prisma.client.create({
    data: { ...parsed.data, companyId: req.user.companyId }
  });

  return ok(res, client, 201);
}
