import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { admin, logout } = useAuth();
  const nav = useNavigate();
  const location = useLocation();

  if (!admin) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-full px-6 pt-6 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto glass-panel px-6 py-3.5 rounded-2xl flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-xl shadow-md shadow-orange-500/20">
            🍿
          </div>
          <span className="font-black text-base tracking-wider bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            SNACK.FUND
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1 bg-space-950/40 p-1 rounded-xl border border-white/5">
          <NavLink to="/" label="Dashboard" active={isActive('/')} />
          <NavLink to="/employees" label="Employees" active={isActive('/employees')} />
          <NavLink to="/reports" label="Reports" active={isActive('/reports')} />
          <NavLink to="/history" label="History" active={isActive('/history')} />
          <NavLink to="/settlements" label="Settlements" active={isActive('/settlements')} />
          <NavLink to="/analytics" label="Analytics" active={isActive('/analytics')} />
          <NavLink to="/settings" label="Change Penalty" active={isActive('/settings')} />
          <NavLink to="/change-password" label="Change Password" active={isActive('/change-password')} />
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-right">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Admin Control</p>
            <p className="text-xs text-amber-400 font-mono">{admin.email}</p>
          </div>
          <button
            onClick={() => { logout(); nav('/login'); }}
            className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 hover:border-transparent px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-xs"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
}

function NavLink({ to, label, active }) {
  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all duration-200 ${
        active
          ? 'bg-linear-to-r from-amber-500 to-orange-500 text-space-900 shadow-lg shadow-orange-500/15'
          : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      {label}
    </Link>
  );
}