import { FileText, LayoutDashboard, Receipt, Settings, Users, WalletCards, LogOut } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/faturas', label: 'Faturas', icon: FileText },
  { to: '/orcamentos', label: 'Orçamentos', icon: Receipt },
  { to: '/clientes', label: 'Clientes', icon: Users },
  { to: '/despesas', label: 'Despesas', icon: WalletCards },
  { to: '/configuracoes', label: 'Configurações', icon: Settings }
];

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col md:flex-row">
        <aside className="bg-brand-dark px-4 py-6 text-white md:w-72">
          <div className="mb-8">
            <div className="text-3xl font-black"><span className="text-brand.orange">Lori</span>-TI</div>
            <p className="mt-2 text-sm text-slate-300">Gestão de faturas, clientes e orçamento.</p>
          </div>

          <nav className="space-y-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 ${isActive ? 'bg-white text-brand-dark' : 'text-slate-200 hover:bg-slate-800'}`}
              >
                <Icon size={20} />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-10 rounded-2xl bg-slate-800 p-4 text-sm">
            <p className="font-semibold">{user?.company?.name || user?.company?.name || 'Empresa'}</p>
            <p className="mt-1 text-slate-300">{user?.email}</p>
            <button onClick={logout} className="mt-4 flex items-center gap-2 rounded-xl bg-brand.orange px-4 py-2 font-semibold text-white">
              <LogOut size={18} /> Sair
            </button>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
