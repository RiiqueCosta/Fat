import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', companyName: 'Lori-TI' });
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Falha ao cadastrar.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <h1 className="text-4xl font-black">Criar conta</h1>
        {error && <div className="mt-4 rounded-2xl bg-red-50 p-3 text-red-600">{error}</div>}
        <div className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border p-4" placeholder="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="w-full rounded-2xl border p-4" placeholder="Empresa" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
          <input className="w-full rounded-2xl border p-4" placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" className="w-full rounded-2xl border p-4" placeholder="Senha" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="w-full rounded-2xl bg-brand.orange p-4 font-bold text-white">Criar conta</button>
        </div>
        <p className="mt-6 text-sm text-slate-500">Já tem conta? <Link to="/login" className="font-semibold text-blue-600">Entrar</Link></p>
      </form>
    </div>
  );
}
