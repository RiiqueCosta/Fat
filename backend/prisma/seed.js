import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.create({
    data: {
      name: 'Lori-TI',
      phone: '11985258655',
      site: 'https://loriti.com.br',
      email: 'loritisolutions@gmail.com',
      currency: 'BRL'
    }
  });

  const passwordHash = await bcrypt.hash('123456', 10);

  const user = await prisma.user.create({
    data: {
      name: 'Luiz Costa',
      email: 'admin@loriti.com',
      passwordHash,
      companyId: company.id
    }
  });

  const client = await prisma.client.create({
    data: {
      name: 'Elon Musk',
      email: 'elon.musk@spacex.com',
      phone: '+1 555 123 456',
      company: 'Space X',
      companyId: company.id
    }
  });

  await prisma.invoice.create({
    data: {
      number: 'FAT0001',
      description: 'Reparação de fogetões SpaceX',
      quantity: 1,
      unitPrice: 12000,
      taxRate: 18,
      issueDate: new Date('2026-04-21'),
      dueDate: new Date('2026-04-28'),
      status: 'PENDING',
      companyId: company.id,
      clientId: client.id
    }
  });

  await prisma.estimate.create({
    data: {
      number: 'ORC0001',
      description: 'Instalação de cabeamento estruturado',
      quantity: 1,
      unitPrice: 2800,
      taxRate: 0,
      issueDate: new Date(),
      expiryDate: new Date(new Date().setDate(new Date().getDate() + 15)),
      status: 'PENDING',
      companyId: company.id,
      clientId: client.id
    }
  });

  await prisma.expense.createMany({
    data: [
      { title: 'Combustível', category: 'Deslocamento', amount: 150, expenseDate: new Date(), companyId: company.id },
      { title: 'Conector RJ45', category: 'Materiais', amount: 85, expenseDate: new Date(), companyId: company.id }
    ]
  });

  console.log('Seed criada. Usuário: admin@loriti.com | Senha: 123456');
}

main().finally(() => prisma.$disconnect());
