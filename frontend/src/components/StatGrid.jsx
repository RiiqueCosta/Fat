import Card from './Card';
import { formatCurrency } from '../utils/format';

export default function StatGrid({ data }) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card title="Total faturado" value={formatCurrency(data?.billed || 0)} />
      <Card title="Recebido" value={formatCurrency(data?.received || 0)} />
      <Card title="Não pago" value={formatCurrency(data?.unpaid || 0)} />
      <Card title="Saldo" value={formatCurrency(data?.balance || 0)} />
    </div>
  );
}
