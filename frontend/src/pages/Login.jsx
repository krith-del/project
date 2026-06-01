import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setE] = useState('');
  const [password, setP] = useState('');
  const [err, setErr] = useState('');

  const submit = async e => {
    e.preventDefault();
    try { await login(email, password); nav('/'); }
    catch (e) { setErr(e.response?.data?.error || 'Authentication denied.'); }
  };

  return (
    <div className="min-h-screen bg-space-900 flex items-center justify-center relative overflow-hidden p-6">
      {/* Absolute Neon Glow Elements */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl aurora-blur"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl aurora-blur" style={{ animationDelay: '-4s' }}></div>

      <div className="w-full max-w-md glass-panel p-10 rounded-3xl relative z-10 shadow-2xl border border-white/10">
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-linear-to-tr from-amber-500 to-orange-500 items-center justify-center text-3xl shadow-lg shadow-orange-500/20">
            🍿
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">SYSTEM ACCESS</h1>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Snack Fund Admin Vault</p>
        </div>

        {err && (
          <div className="bg-red-500/10 border border-red-500/30 p-3.5 rounded-xl text-red-400 text-xs font-bold mb-6">
            🛑 {err}
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2">Security Username</label>
            <input
              type="email"
              className="w-full bg-space-950/60 border border-white/10 focus:border-amber-500 p-3.5 rounded-xl outline-none transition-all font-medium text-sm text-white"
              placeholder="admin@workspace.com"
              value={email}
              onChange={e => setE(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2">Secret Key</label>
            <input
              type="password"
              className="w-full bg-space-950/60 border border-white/10 focus:border-amber-500 p-3.5 rounded-xl outline-none transition-all font-medium text-sm text-white"
              placeholder="••••••••"
              value={password}
              onChange={e => setP(e.target.value)}
              required
            />
          </div>

          <button className="w-full bg-linear-to-r from-amber-500 via-orange-500 to-red-500 text-space-900 p-3.5 rounded-xl font-black text-sm tracking-wider uppercase transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.01] active:scale-[0.99] mt-2 cursor-pointer">
            Initialize Admin Session
          </button>
        </form>
      </div>
    </div>
  );
}