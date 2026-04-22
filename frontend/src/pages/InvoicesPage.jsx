import { useEffect, useState } from 'react';
import api from '../api/http';
import FabButton from '../components/FabButton';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { formatCurrency, toDateInputValue } from '../utils/format';

export default function InvoicesPage() {
  const [items, setItems] = useState([]);
  const [clients, setClients] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    clientId: '', description: '', quantity: 1, unitPrice: 0, taxRate: 0,
    issueDate: toDateInputValue(), dueDate: toDateInputValue(), status: 'PENDING'
  });

  const load = async () => {
    const [invoiceRes, clientRes] = await Promise.all([api.get('/invoices'), api.get('/clients')]);
    setItems(invoiceRes.data.data);
    setClients(clientRes.data.data);
    if (clientRes.data.data.length && !form.clientId) setForm((old) => ({ ...old, clientId: clientRes.data.data[0].id }));
  };

  useEffect(() => { load(); }, []);

  const createInvoice = async (e) => {
    e.preventDefault();
    await api.post('/invoices', form);
    setOpen(false);
    setForm({ ...form, description: '', quantity: 1, unitPrice: 0, taxRate: 0 });
    load();
  };

  const markAsPaid = async (id) => {
    await api.patch(`/invoices/${id}/pay`);
    load();
  };

  return (
    <div>
      <PageHeader title="Faturas" subtitle="Crie, acompanhe e compartilhe suas cobranças." />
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
                const whatsappText = encodeURIComponent(`Olá ${item.client.name}, segue sua fatura ${item.number} da Lori-TI.`);
                return (
                  <tr key={item.id} className="border-t">
                    <td className="p-3 font-semibold">{item.number}</td>
                    <td className="p-3">{item.client.name}</td>
                    <td className="p-3">{item.description}</td>
                    <td className="p-3">{item.status === 'PAID' ? 'Pago' : 'Pendente'}</td>
                    <td className="p-3">{formatCurrency(total)}</td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-2">
                        <a className="rounded-xl border px-3 py-2" href={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:4000'}/api/invoices/${item.id}/pdf`} target="_blank">PDF</a>
                        <a className="rounded-xl border px-3 py-2" href={`https://wa.me/?text=${whatsappText}`} target="_blank">WhatsApp</a>
                        {item.status !== 'PAID' && <button className="rounded-xl bg-green-600 px-3 py-2 text-white" onClick={() => markAsPaid(item.id)}>Marcar paga</button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Nova fatura">
        <form onSubmit={createInvoice} className="grid gap-4">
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
            <input type="date" className="rounded-2xl border p-3" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>
          <button className="rounded-2xl bg-brand.orange p-3 font-bold text-white">Salvar fatura</button>
        </form>
      </Modal>

      <FabButton label="Criar nova fatura" onClick={() => setOpen(true)} />
    </div>
  );
}
