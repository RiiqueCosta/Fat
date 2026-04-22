import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin@loriti.com', password: '123456' });
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Falha ao entrar.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <h1 className="text-4xl font-black"><span className="text-brand.orange">Lori</span>-TI SaaS</h1>
        <p className="mt-2 text-slate-500">Entre para gerir faturas, clientes e orçamentos.</p>
        {error && <div className="mt-4 rounded-2xl bg-red-50 p-3 text-red-600">{error}</div>}
        <div className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border p-4" placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" className="w-full rounded-2xl border p-4" placeholder="Senha" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="w-full rounded-2xl bg-brand.orange p-4 font-bold text-white">Entrar</button>
        </div>
        <p className="mt-6 text-sm text-slate-500">Não tem conta? <Link to="/register" className="font-semibold text-blue-600">Criar agora</Link></p>
      </form>
    </div>
  );
}
