import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { fail, ok } from '../utils/http.js';

const settingsSchema = z.object({
  name: z.string().min(2),
  logoUrl: z.string().optional().or(z.literal('')),
  phone: z.string().optional(),
  site: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  currency: z.string().default('BRL')
});

export async function getSettings(req, res) {
  const company = await prisma.company.findUnique({ where: { id: req.user.companyId } });
  return ok(res, company);
}

export async function updateSettings(req, res) {
  const parsed = settingsSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());

  const company = await prisma.company.update({
    where: { id: req.user.companyId },
    data: parsed.data
  });

  return ok(res, company);
}
