# Lori-TI SaaS

Projeto MVP de um sistema web estilo SaaS inspirado no Invoice Fly, focado em pequenas empresas de serviços de TI.

## O que já vem pronto

- Autenticação com JWT
- Dashboard com métricas e gráfico
- Cadastro de clientes
- Cadastro de faturas
- Geração de PDF de fatura
- Compartilhamento via WhatsApp
- Cadastro de orçamentos
- Conversão de orçamento em fatura
- Cadastro de despesas
- Configurações da empresa
- Estrutura preparada para multiempresa

## Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Recharts

### Backend
- Node.js
- Express
- Prisma
- SQLite (MVP inicial)
- JWT
- PDFKit

## Estrutura

```bash
/frontend
/backend
```

## Como rodar localmente

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js
npm run dev
```

API em:

```bash
http://localhost:4000
```

Usuário seed:

- E-mail: `admin@loriti.com`
- Senha: `123456`

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App em:

```bash
http://localhost:5173
```

## Deploy

### Frontend na Vercel
- Importar a pasta `frontend`
- Variável: `VITE_API_URL=https://SEU-BACKEND/api`

### Backend na Railway/Render
- Importar a pasta `backend`
- Definir variáveis do `.env`
- Rodar:

```bash
npm install
npx prisma generate
npx prisma db push
npm start
```

## Evoluções recomendadas

- Migrar SQLite para PostgreSQL
- Upload real de logo
- CRUD completo com edição/exclusão
- Itens múltiplos por fatura
- Stripe para plano recorrente
- Permissões por equipe
- Envio de e-mail com PDF
- Controle de vencimento e lembretes
- Versão PWA

## Observação importante

Este pacote é um **MVP funcional/base de produto**, não um SaaS final de produção. Ele já entrega a estrutura principal e acelera muito o desenvolvimento, mas ainda vale reforçar autenticação, validações, logs, testes, upload de arquivos e pagamentos antes de vender em escala.
