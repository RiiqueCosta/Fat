import { useEffect, useState } from 'react';
import api from '../api/http';
import FabButton from '../components/FabButton';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { formatCurrency, toDateInputValue } from '../utils/format';

export default function EstimatesPage() {
  const [items, setItems] = useState([]);
  const [clients, setClients] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    clientId: '', description: '', quantity: 1, unitPrice: 0, taxRate: 0,
    issueDate: toDateInputValue(), expiryDate: toDateInputValue(), status: 'PENDING'
  });

  const load = async () => {
    const [estimateRes, clientRes] = await Promise.all([api.get('/estimates'), api.get('/clients')]);
    setItems(estimateRes.data.data);
    setClients(clientRes.data.data);
    if (clientRes.data.data.length && !form.clientId) setForm((old) => ({ ...old, clientId: clientRes.data.data[0].id }));
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/estimates', form);
    setOpen(false);
    load();
  };

  const convert = async (id) => {
    await api.post(`/estimates/${id}/convert`);
    load();
  };

  return (
    <div>
      <PageHeader title="Orçamentos" subtitle="Crie propostas e converta em faturas." />
      <div className="rounded-3xl bg-white p-4 shadow-soft">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="text-slate-400">
                <th className="p-3">Número</th>
                <th className="p-3">Cliente</th>
                <th className="p-3">Descrição</th>
                <th className="p-3">Status</th>
                <th className="p-3">Total</th>
                <th className="p-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const total = item.quantity * item.unitPrice * (1 + item.taxRate / 100);
                return (
                  <tr key={item.id} className="border-t">
                    <td className="p-3 font-semibold">{item.number}</td>
                    <td className="p-3">{item.client.name}</td>
                    <td className="p-3">{item.description}</td>
                    <td className="p-3">{item.status}</td>
                    <td className="p-3">{formatCurrency(total)}</td>
                    <td className="p-3">{item.status !== 'CONVERTED' && <button className="rounded-xl bg-blue-600 px-3 py-2 text-white" onClick={() => convert(item.id)}>Converter em fatura</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo orçamento">
        <form onSubmit={submit} className="grid gap-4">
          <select className="rounded-2xl border p-3" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}>
            {clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}
          </select>
          <input className="rounded-2xl border p-3" placeholder="Descrição" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-3 gap-3">
            <input type="number" className="rounded-2xl border p-3" placeholder="Qtd" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
            <input type="number" className="rounded-2xl border p-3" placeholder="Valor unitário" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
            <input type="number" className="rounded-2xl border p-3" placeholder="Imposto %" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input type="date" className="rounded-2xl border p-3" value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} />
            <input type="date" className="rounded-2xl border p-3" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} />
          </div>
          <button className="rounded-2xl bg-brand.orange p-3 font-bold text-white">Salvar orçamento</button>
        </form>
      </Modal>

      <FabButton label="Criar novo orçamento" onClick={() => setOpen(true)} />
    </div>
  );
}
