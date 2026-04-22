import { useEffect, useState } from 'react';
import api from '../api/http';
import FabButton from '../components/FabButton';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';

export default function ClientsPage() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });

  const load = async (value = '') => {
    const res = await api.get(`/clients?search=${encodeURIComponent(value)}`);
    setItems(res.data.data);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/clients', form);
    setOpen(false);
    setForm({ name: '', email: '', phone: '', company: '' });
    load(search);
  };

  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Base de clientes com busca rápida e filtro."
        action={<input className="rounded-2xl border p-3" placeholder="Buscar cliente" value={search} onChange={(e) => { setSearch(e.target.value); load(e.target.value); }} />}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((client) => (
          <div key={client.id} className="rounded-3xl bg-white p-5 shadow-soft">
            <h3 className="text-xl font-bold">{client.name}</h3>
            <p className="mt-2 text-slate-500">{client.company || 'Sem empresa'}</p>
            <p className="mt-1 text-sm text-slate-400">{client.email || 'Sem e-mail'}</p>
            <p className="mt-1 text-sm text-slate-400">{client.phone || 'Sem telefone'}</p>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo cliente">
        <form onSubmit={submit} className="grid gap-4">
          <input className="rounded-2xl border p-3" placeholder="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Telefone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Empresa" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <button className="rounded-2xl bg-brand.orange p-3 font-bold text-white">Salvar cliente</button>
        </form>
      </Modal>

      <FabButton label="Adicionar cliente" onClick={() => setOpen(true)} />
    </div>
  );
}
