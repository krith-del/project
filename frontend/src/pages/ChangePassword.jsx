import { useState } from 'react';
import api from '../api/axios';

export default function ChangePassword() {
  const [cur, setCur] = useState(''); const [nw, setNw] = useState(''); const [c2, setC2] = useState('');
  const [msg, setMsg] = useState(''); const [err, setErr] = useState('');

  const submit = async e => {
    e.preventDefault(); setMsg(''); setErr('');
    if (nw !== c2) return setErr('Verification arrays do not align.');
    if (nw.length < 6) return setErr('Security threshold violation: Key too short.');
    try {
      const { data } = await api.post('/auth/change-password', { currentPassword: cur, newPassword: nw });
      setMsg(data.message); setCur(''); setNw(''); setC2('');
    } catch (e) { setErr(e.response?.data?.error || 'Execution fault.'); }
  };

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-md mx-auto space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-red-400">Security Management</p>
        <h1 className="text-3xl font-black text-white mt-1">Change Password</h1>
      </div>

      <form onSubmit={submit} className="glass-panel p-6 rounded-2xl space-y-4 shadow-2xl">
        {msg && <p className="text-emerald-400 text-xs font-bold bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">✓ {msg}</p>}
        {err && <p className="text-red-400 text-xs font-bold bg-red-500/5 p-3 rounded-xl border border-red-500/10">⚠️ {err}</p>}

        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Existing Password</label>
          <input className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-medium text-white outline-none" type="password" value={cur} onChange={e => setCur(e.target.value)} required />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">New Password</label>
          <input className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-medium text-white outline-none" type="password" value={nw} onChange={e => setNw(e.target.value)} required />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Verify Password</label>
          <input className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-medium text-white outline-none" type="password" value={c2} onChange={e => setC2(e.target.value)} required />
        </div>
        <button className="w-full bg-space-800 hover:bg-space-700 text-white border border-white/10 p-3 rounded-xl font-black text-xs uppercase tracking-wider transition-colors mt-2 cursor-pointer">Change Password</button>
      </form>
    </div>
  );
}