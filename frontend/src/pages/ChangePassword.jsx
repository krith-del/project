import { useState } from 'react';
import api from '../api/axios';

export default function ChangePassword() {
  const [cur,setCur]=useState(''); const [nw,setNw]=useState(''); const [c2,setC2]=useState('');
  const [msg,setMsg]=useState(''); const [err,setErr]=useState('');

  const submit = async e => {
    e.preventDefault(); setMsg(''); setErr('');
    if (nw !== c2) return setErr('New passwords do not match');
    if (nw.length < 6) return setErr('Password must be at least 6 characters');
    try {
      const { data } = await api.post('/auth/change-password',
        { currentPassword: cur, newPassword: nw });
      setMsg(data.message); setCur(''); setNw(''); setC2('');
    } catch(e){ setErr(e.response?.data?.error || 'Failed'); }
  };
  return (
    <div className="p-8 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Change Password</h1>
      <form onSubmit={submit} className="bg-white p-6 rounded shadow space-y-3">
        {msg && <p className="text-green-600 text-sm">{msg}</p>}
        {err && <p className="text-red-500 text-sm">{err}</p>}
        <input className="border p-2 w-full rounded" type="password" placeholder="Current password"
          value={cur} onChange={e=>setCur(e.target.value)} />
        <input className="border p-2 w-full rounded" type="password" placeholder="New password"
          value={nw} onChange={e=>setNw(e.target.value)} />
        <input className="border p-2 w-full rounded" type="password" placeholder="Confirm new password"
          value={c2} onChange={e=>setC2(e.target.value)} />
        <button className="bg-slate-900 text-white px-4 py-2 rounded w-full">Update Password</button>
      </form>
    </div>
  );
}