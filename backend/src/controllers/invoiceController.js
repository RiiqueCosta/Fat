import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { fail, ok } from '../utils/http.js';
import { buildSequentialNumber } from '../utils/numbering.js';
import { buildInvoicePdfBuffer } from '../services/pdfService.js';

const invoiceSchema = z.object({
  clientId: z.string().min(1),
  description: z.string().min(2),
  quantity: z.coerce.number().int().positive(),
  unitPrice: z.coerce.number().positive(),
  taxRate: z.coerce.number().min(0).max(100),
  issueDate: z.string(),
  dueDate: z.string(),
  status: z.enum(['PENDING', 'PAID']).default('PENDING')
});

export async function listInvoices(req, res) {
  const invoices = await prisma.invoice.findMany({
    where: { companyId: req.user.companyId },
    include: { client: true },
    orderBy: { createdAt: 'desc' }
  });
  return ok(res, invoices);
}

export async function createInvoice(req, res) {
  const parsed = invoiceSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());

  const totalCount = await prisma.invoice.count({ where: { companyId: req.user.companyId } });
  const invoice = await prisma.invoice.create({
    data: {
      number: buildSequentialNumber('FAT', totalCount),
      ...parsed.data,
      issueDate: new Date(parsed.data.issueDate),
      dueDate: new Date(parsed.data.dueDate),
      companyId: req.user.companyId
    },
    include: { client: true }
  });

  return ok(res, invoice, 201);
}

export async function markInvoicePaid(req, res) {
  const invoice = await prisma.invoice.update({
    where: { id: req.params.id },
    data: { status: 'PAID' },
    include: { client: true }
  });
  return ok(res, invoice);
}

export async function invoicePdf(req, res) {
  const invoice = await prisma.invoice.findFirst({
    where: { id: req.params.id, companyId: req.user.companyId },
    include: { client: true, company: true }
  });
  if (!invoice) return fail(res, 'Fatura não encontrada.', 404);

  const buffer = await buildInvoicePdfBuffer({ company: invoice.company, invoice });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename=${invoice.number}.pdf`);
  return res.send(buffer);
}
