import dayjs from 'dayjs';
import { prisma } from '../config/prisma.js';
import { ok } from '../utils/http.js';

export async function dashboard(req, res) {
  const invoices = await prisma.invoice.findMany({ where: { companyId: req.user.companyId } });
  const expenses = await prisma.expense.findMany({ where: { companyId: req.user.companyId } });

  const totals = invoices.reduce((acc, item) => {
    const subtotal = item.quantity * item.unitPrice;
    const tax = subtotal * (item.taxRate / 100);
    const total = subtotal + tax;
    acc.billed += total;
    if (item.status === 'PAID') acc.received += total;
    else acc.unpaid += total;
    return acc;
  }, { billed: 0, received: 0, unpaid: 0 });

  const expenseTotal = expenses.reduce((sum, item) => sum + item.amount, 0);

  const monthlyMap = new Map();
  for (let i = 5; i >= 0; i--) {
    const key = dayjs().subtract(i, 'month').format('YYYY-MM');
    monthlyMap.set(key, 0);
  }

  invoices.forEach((invoice) => {
    const key = dayjs(invoice.issueDate).format('YYYY-MM');
    if (monthlyMap.has(key)) {
      const total = invoice.quantity * invoice.unitPrice * (1 + invoice.taxRate / 100);
      monthlyMap.set(key, monthlyMap.get(key) + total);
    }
  });

  const growth = Array.from(monthlyMap.entries()).map(([month, total]) => ({ month, total }));

  return ok(res, {
    billed: totals.billed,
    received: totals.received,
    unpaid: totals.unpaid,
    expenses: expenseTotal,
    balance: totals.received - expenseTotal,
    growth
  });
}
