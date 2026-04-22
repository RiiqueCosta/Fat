import { useEffect, useState } from 'react';
import api from '../api/http';
import PageHeader from '../components/PageHeader';

export default function SettingsPage() {
  const [form, setForm] = useState({ name: '', logoUrl: '', phone: '', site: '', email: '', currency: 'BRL' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/settings').then((res) => setForm(res.data.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.put('/settings', form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl">
      <PageHeader title="Configurações" subtitle="Dados da empresa para PDFs e sistema." />
      <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-soft">
        {saved && <div className="mb-4 rounded-2xl bg-green-50 p-3 text-green-700">Configurações salvas com sucesso.</div>}
        <div className="grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border p-3" placeholder="Nome" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Logo URL" value={form.logoUrl || ''} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Telefone" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Site" value={form.site || ''} onChange={(e) => setForm({ ...form, site: e.target.value })} />
          <input className="rounded-2xl border p-3" placeholder="Email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <select className="rounded-2xl border p-3" value={form.currency || 'BRL'} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
            <option value="BRL">BRL</option>
            <option value="USD">USD</option>
          </select>
        </div>
        <button className="mt-6 rounded-2xl bg-brand.orange px-5 py-3 font-bold text-white">Salvar</button>
      </form>
    </div>
  );
}
