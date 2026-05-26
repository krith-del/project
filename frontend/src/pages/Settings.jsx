import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Settings() {
  const [amount,setAmount]=useState(50); const [msg,setMsg]=useState('');
  useEffect(()=>{ api.get('/settings').then(r=>setAmount(r.data.amount)); },[]);
  const save = async e => {
    e.preventDefault();
    const { data } = await api.put('/settings', { amount: parseInt(amount) });
    setAmount(data.amount); setMsg('Saved!'); setTimeout(()=>setMsg(''),1500);
  };
  return (
    <div className="p-8 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <form onSubmit={save} className="bg-white p-6 rounded shadow space-y-3">
        <label className="block">
          <span className="text-sm">Late fine amount (₹)</span>
          <input type="number" min="1" className="border p-2 rounded w-full mt-1"
            value={amount} onChange={e=>setAmount(e.target.value)}/>
        </label>
        <button className="bg-slate-900 text-white px-4 py-2 rounded">Save</button>
        {msg && <span className="ml-3 text-green-600">{msg}</span>}
      </form>
    </div>
  );
}