import { useEffect, useState } from 'react';
import api from '../api/axios';
import dayjs from 'dayjs';

export default function Settings() {
  const [amount, setAmount] = useState(50);
  const [msg,    setMsg]    = useState('');
  const [logs,   setLogs]   = useState([]);

  const loadAll = async () => {
    const [{ data: s }, { data: l }] = await Promise.all([
      api.get('/settings'),
      api.get('/settings/logs'),
    ]);
    setAmount(s.amount);
    setLogs(l);
  };

  useEffect(() => { loadAll(); }, []);

  const save = async e => {
    e.preventDefault();
    const { data } = await api.put('/settings', { amount: parseInt(amount) });
    setAmount(data.amount);
    setMsg('Saved!');
    setTimeout(() => setMsg(''), 1500);
    // Reload logs to show the new entry
    const { data: l } = await api.get('/settings/logs');
    setLogs(l);
  };

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-4xl mx-auto space-y-8">
      {/* Settings Top Header Block */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">System Configuration Terminal</p>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">
            Control Settings
          </h1>
        </div>
      </div>

      {/* Penalty Amount Form */}
      <div className="bg-space-800/80 border border-white/10 rounded-2xl p-6 shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-white/[0.02] to-transparent pointer-events-none rounded-bl-full"></div>
        
        <h2 className="text-sm font-black uppercase tracking-widest text-white mb-4 flex items-center gap-2">
          <span className="w-1.5 h-3 bg-amber-500 rounded-xs"></span>
          Rule Engine Calibration: Late Fine Policy
        </h2>

        <form onSubmit={save} className="flex flex-col sm:flex-row items-end gap-4">
          <div className="flex-1 w-full flex flex-col space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Late Fine Amount Vector (₹)</label>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-3 rounded-xl outline-none transition-all text-sm font-bold text-white shadow-inner font-mono"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-space-900 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 cursor-pointer">
              Execute Save
            </button>
            {msg && (
              <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-3 rounded-xl animate-pulse whitespace-nowrap">
                ⚙️ {msg}
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Penalty Change Log */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Policy Change History Immutable Log
          </span>
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
        </div>

        <div className="overflow-x-auto">
          {logs.length === 0 ? (
            <p className="p-8 text-center text-xs font-bold uppercase tracking-widest text-slate-500 italic">
              🚫 No structural rule updates discovered in the logs
            </p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
                  <th className="p-4 pl-6">Temporal Timestamp</th>
                  <th className="p-4">Baseline Delta (Old)</th>
                  <th className="p-4">Calibrated Matrix (New)</th>
                  <th className="p-4 pr-6">Operator Identity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
                {logs.map(l => (
                  <tr key={l.id} className="transition-all duration-150 hover:bg-white/[0.02]">
                    <td className="p-4 pl-6 text-slate-400 font-mono text-xs">
                      {dayjs(l.createdAt).format('DD MMM YYYY')} 
                      <span className="text-[10px] uppercase font-black tracking-wider text-slate-600 ml-1.5 font-sans">
                        {dayjs(l.createdAt).format('hh:mm A')}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-sm">
                      {l.oldValue ? (
                        <span className="text-red-400/70 line-through">₹{l.oldValue}</span>
                      ) : (
                        <span className="text-slate-600 font-sans text-xs">—</span>
                      )}
                    </td>
                    <td className="p-4 font-mono text-sm font-bold text-emerald-400">₹{l.newValue}</td>
                    <td className="p-4 pr-6 text-xs font-bold uppercase tracking-widest text-slate-400">{l.changedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}