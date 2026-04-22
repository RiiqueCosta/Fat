import { useEffect, useState } from 'react';
import api from '../api/http';
import FabButton from '../components/FabButton';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { formatCurrency, toDateInputValue } from '../utils/format';

export default function ExpensesPage() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', category: '', amount: 0, expenseDate: toDateInputValue() });

  const load = async () => {
    const res = await api.get('/expenses');
    setItems(res.data.data);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/expenses', form);
    setOpen(false);
    load();
  };

  return (
    <div>
      <PageHeader title="Despesas" subtitle="Registre custos e acompanhe seu saldo." />
      <div className="rounded-3xl bg-white p-4 shadow-soft">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="text-slate-400">
                <th className="p-3">Título</th>
                <th className="p-3">Categoria</th>
                <th className="p-3">Data</th>
                <th className="p-3">Valor</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-3">{item.title}</td>
                  <td className="p-3">{item.category}</td>
                  <td className="p-3">{new Date(item.expenseDate).toLocaleDateString('pt-BR')}</td>
                  <td className="p-3">{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Nova despesa">
        <form onSubmit={submit} className="grid gap-4">
          <input className="rounded-2xl border p-3" placeholder="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Categoria" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <input type="number" className="rounded-2xl border p-3" placeholder="Valor" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <input type="date" className="rounded-2xl border p-3" value={form.expenseDate} onChange={(e) => setForm({ ...form, expenseDate: e.target.value })} />
          <button className="rounded-2xl bg-brand.orange p-3 font-bold text-white">Salvar despesa</button>
        </form>
      </Modal>

      <FabButton label="Adicionar despesa" onClick={() => setOpen(true)} />
    </div>
  );
}
