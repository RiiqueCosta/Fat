import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { fail, ok } from '../utils/http.js';

const expenseSchema = z.object({
  title: z.string().min(2),
  category: z.string().min(2),
  amount: z.coerce.number().positive(),
  expenseDate: z.string()
});

export async function listExpenses(req, res) {
  const expenses = await prisma.expense.findMany({
    where: { companyId: req.user.companyId },
    orderBy: { expenseDate: 'desc' }
  });
  return ok(res, expenses);
}

export async function createExpense(req, res) {
  const parsed = expenseSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 'Dados inválidos.', 422, parsed.error.flatten());
  const expense = await prisma.expense.create({
    data: { ...parsed.data, expenseDate: new Date(parsed.data.expenseDate), companyId: req.user.companyId }
  });
  return ok(res, expense, 201);
}
