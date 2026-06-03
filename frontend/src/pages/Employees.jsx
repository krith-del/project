import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Employees() {
  const [list, setList]     = useState([]);
  const [form, setForm]     = useState({ name: '', empCode: '', department: '', email: '' });
  const [editId, setEditId] = useState(null);

  const load = () => api.get('/employees').then(r => setList(r.data));
  useEffect(() => { load(); }, []);

  const save = async e => {
    e.preventDefault();
    if (editId) await api.put(`/employees/${editId}`, form);
    else await api.post('/employees', form);
    setForm({ name: '', empCode: '', department: '', email: '' });
    setEditId(null);
    load();
  };

  const edit = e => {
    setForm({ name: e.name, empCode: e.empCode, department: e.department || '', email: e.email || '' });
    setEditId(e.id);
  };

  const del = async id => {
    if (confirm('Delete record card permanently?')) {
      await api.delete(`/employees/${id}`);
      load();
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-purple-400">Roster Administration</p>
        <h1 className="text-3xl font-black text-white mt-1">Staff Database</h1>
      </div>

      {/* Controls Form Box Component */}
      <form onSubmit={save} className="glass-panel p-6 rounded-2xl shadow-xl space-y-4">
        <h2 className="font-black text-xs uppercase tracking-wider text-amber-400 mb-2">
          {editId ? 'Apply Patch / Edit Employee' : 'Add Employee'}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Legal Identity Name *</label>
            <input
              className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-medium text-white outline-none"
              placeholder="John Doe"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Employee Identity Code *</label>
            <input
              className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-mono text-amber-400 outline-none"
              placeholder="EMP001"
              value={form.empCode}
              onChange={e => setForm({ ...form, empCode: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Assigned Unit/Dept</label>
            <input
              className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-medium text-white outline-none"
              placeholder="Engineering"
              value={form.department}
              onChange={e => setForm({ ...form, department: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Email (for notifications)</label>
            <input
              type="email"
              className="w-full bg-space-950/60 border border-white/10 focus:border-amber-400 p-2.5 rounded-xl text-sm font-medium text-white outline-none"
              placeholder="john@company.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button className="bg-linear-to-r from-amber-500 to-orange-500 text-space-900 px-6 py-2.5 h-[42px] rounded-xl font-black text-xs uppercase tracking-wider shadow-md shadow-orange-500/10 hover:shadow-orange-500/30 transition-all duration-200 cursor-pointer">
            {editId ? 'Apply Patch' : 'Add Employee'}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => { setForm({ name: '', empCode: '', department: '', email: '' }); setEditId(null); }}
              className="bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5 px-6 py-2.5 h-[42px] rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Roster Table Layout Component */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
              <th className="p-4 pl-6">Profile Identity</th>
              <th className="p-4">Assigned ID</th>
              <th className="p-4">Department Classification</th>
              <th className="p-4">Email Address</th>
              <th className="p-4 text-right pr-6">Data Adjustments</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
            {list.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-500 italic">
                  No employees registered in the network database yet.
                </td>
              </tr>
            )}
            {list.map(e => (
              <tr key={e.id} className="hover:bg-white/[0.01] transition-colors">
                <td className="p-4 pl-6 font-bold text-white">{e.name}</td>
                <td className="p-4 font-mono text-xs text-amber-400">{e.empCode}</td>
                <td className="p-4">
                  <span className="bg-space-800 text-slate-300 px-2 py-0.5 rounded text-xs border border-white/5">
                    {e.department || '—'}
                  </span>
                </td>
                <td className="p-4 text-xs text-slate-400">{e.email || <span className="text-slate-600 italic">no email</span>}</td>
                <td className="p-4 text-right pr-6 space-x-2">
                  <button onClick={() => edit(e)} className="bg-white/5 hover:bg-amber-500 hover:text-space-900 border border-white/5 px-3 py-1 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer">Edit</button>
                  <button onClick={() => del(e.id)} className="bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/10 px-3 py-1 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}