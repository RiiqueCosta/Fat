import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { fail, ok } from '../utils/http.js';
import { buildSequentialNumber } from '../utils/numbering.js';

const estimateSchema = z.object({
  clientId: z.string(),
  description: z.string().min(2),
  quantity: z.coerce.number().int().positive(),
  unitPrice: z.coerce.number().positive(),
  taxRate: z.coerce.number().min(0).max(100),
  issueDate: z.string(),
  expiryDate: z.string(),
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).default('PENDING')
});

export async function listEstimates(req, res) {
  const items = await prisma.estimate.findMany({
    where: { companyId: req.user.companyId },
    include: { client: true },
    orderBy: { createdAt: 'desc' }
  });
  return ok(res, items);
}

export async function createEstimate(req, res) {
  const parsed = estimateSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());

  const totalCount = await prisma.estimate.count({ where: { companyId: req.user.companyId } });
  const estimate = await prisma.estimate.create({
    data: {
      number: buildSequentialNumber('ORC', totalCount),
      ...parsed.data,
      issueDate: new Date(parsed.data.issueDate),
      expiryDate: new Date(parsed.data.expiryDate),
      companyId: req.user.companyId
    },
    include: { client: true }
  });
  return ok(res, estimate, 201);
}

export async function convertEstimate(req, res) {
  const estimate = await prisma.estimate.findFirst({
    where: { id: req.params.id, companyId: req.user.companyId }
  });
  if (!estimate) return fail(res, 'Orçamento não encontrado.', 404);

  const invoiceCount = await prisma.invoice.count({ where: { companyId: req.user.companyId } });
  const invoice = await prisma.invoice.create({
    data: {
      number: buildSequentialNumber('FAT', invoiceCount),
      description: estimate.description,
      quantity: estimate.quantity,
      unitPrice: estimate.unitPrice,
      taxRate: estimate.taxRate,
      issueDate: new Date(),
      dueDate: estimate.expiryDate,
      clientId: estimate.clientId,
      companyId: estimate.companyId,
      status: 'PENDING'
    },
    include: { client: true }
  });

  await prisma.estimate.update({ where: { id: estimate.id }, data: { status: 'CONVERTED' } });
  return ok(res, invoice);
}
