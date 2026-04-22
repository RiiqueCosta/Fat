import { useEffect, useState } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '../api/http';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';
import StatGrid from '../components/StatGrid';
import { formatCurrency } from '../utils/format';

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    api.get('/reports/dashboard').then((res) => setDashboard(res.data.data));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" subtitle="Resumo financeiro do seu negócio." />
      <StatGrid data={dashboard || {}} />
      <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
        <Card title="Crescimento mensal">
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dashboard?.growth || []}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Line type="monotone" dataKey="total" stroke="#ff7a00" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Resumo rápido">
          <div className="space-y-4 pt-4 text-sm">
            <div className="rounded-2xl bg-slate-50 p-4">Recebido: <strong>{formatCurrency(dashboard?.received || 0)}</strong></div>
            <div className="rounded-2xl bg-slate-50 p-4">Despesas: <strong>{formatCurrency(dashboard?.expenses || 0)}</strong></div>
            <div className="rounded-2xl bg-slate-50 p-4">Não pago: <strong>{formatCurrency(dashboard?.unpaid || 0)}</strong></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
