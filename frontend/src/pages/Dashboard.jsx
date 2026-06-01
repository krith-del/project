import { useEffect, useState } from 'react';
import api from '../api/axios';
import dayjs from 'dayjs';

export default function Dashboard() {
  const [emps, setEmps]           = useState([]);
  const [lateIds, setLateIds]     = useState([]);
  const [week, setWeek]           = useState({ total: 0, count: 0 });
  const [inventory, setInventory] = useState({ totalEverCollected: 0, inventoryCurrentFunds: 0 });
  const [q, setQ]                 = useState('');
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));

  const load = async (date) => {
    const d = date || selectedDate;
    const [e, t, w, inv] = await Promise.all([
      api.get('/employees'),
      api.get(`/late/day?date=${d}`),
      api.get('/late/week-total'),
      api.get('/settlements/inventory'),
    ]);
    setEmps(e.data);
    setLateIds(t.data);
    setWeek(w.data);
    setInventory(inv.data);
  };

  useEffect(() => { load(selectedDate); }, [selectedDate]);

  const goDay = (offset) => {
    const newDate = dayjs(selectedDate).add(offset, 'day').format('YYYY-MM-DD');
    if (newDate > dayjs().format('YYYY-MM-DD')) return;
    setSelectedDate(newDate);
  };

  const toggle = async (id, isLate) => {
    if (isLate) {
      await api.post('/late/unmark', { employeeId: id, date: selectedDate });
    } else {
      try { await api.post('/late/mark', { employeeId: id, date: selectedDate }); }
      catch (e) { alert(e.response?.data?.error || 'Error'); }
    }
    load(selectedDate);
  };

  const filtered = emps.filter(e =>
    e.name.toLowerCase().includes(q.toLowerCase()) ||
    e.empCode.toLowerCase().includes(q.toLowerCase())
  );

  const isToday = selectedDate === dayjs().format('YYYY-MM-DD');

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto space-y-8 text-slate-300 selection:bg-amber-500 selection:text-space-900">
      
      {/* Cyberpunk Header Block */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">Terminal</p>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">
            Dashboard
          </h1>
        </div>

        <div className="bg-space-800/80 border border-white/10 rounded-xl px-4 py-2 flex items-center shadow-inner self-start lg:self-center">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400 font-mono">
            🛰️ Status: {isToday ? 'LIVE' : 'REPLAY'}
          </span>
        </div>
      </div>

      {/* Futuristic Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="This Week Late Count"
          value={week.count}
          subtitle="entries marked this week"
          icon="🕒"
        />
        <Card
          title="This Week Collected"
          value={`₹${week.total}`}
          subtitle="fine × late entries"
          icon="⚡"
        />
        <Card
          title="Total Ever Collected"
          value={`₹${inventory.totalEverCollected}`}
          subtitle="all entries ever"
          icon="💎"
        />
        <Card
          title="Inventory Current Funds"
          value={`₹${inventory.inventoryCurrentFunds}`}
          subtitle="collected − spent"
          color="green"
          icon="🔋"
        />
      </div>

      {/* Control Navigation & Query Interface Panel */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-stretch md:items-end bg-space-800/80 border border-white/10 rounded-2xl p-6 shadow-inner">
        
        {/* Chrono Navigation Elements */}
        <div className="flex flex-col space-y-2 flex-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Navigator</label>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => goDay(-1)}
              className="bg-space-900 hover:bg-space-700 text-slate-400 hover:text-white border border-white/5 hover:border-white/20 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all shadow-md"
            >
              ← Prev
            </button>

            <input
              type="date"
              value={selectedDate}
              max={dayjs().format('YYYY-MM-DD')}
              onChange={e => setSelectedDate(e.target.value)}
              className="bg-space-900 border border-white/5 focus:border-amber-500 p-2 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer transition-colors [color-scheme:dark]"
            />

            <button
              onClick={() => goDay(1)}
              disabled={isToday}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md ${
                isToday 
                  ? 'bg-space-900/40 text-slate-600 border border-white/5 cursor-not-allowed' 
                  : 'bg-space-900 hover:bg-space-700 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              Next →
            </button>

            {!isToday && (
              <button
                onClick={() => setSelectedDate(dayjs().format('YYYY-MM-DD'))}
                className="bg-amber-500 hover:bg-amber-600 text-space-900 px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
              >
                Today
              </button>
            )}

            <span className="text-xs font-mono font-bold text-slate-400 border border-white/5 bg-space-900 px-3 py-2 rounded-xl">
              {isToday
                ? `📅 Today — ${dayjs().format('dddd, DD MMM YYYY')}`
                : `📅 ${dayjs(selectedDate).format('dddd, DD MMM YYYY')}`}
            </span>
          </div>
        </div>

        {/* Dynamic Search Box */}
        <div className="flex flex-col space-y-2 w-full md:max-w-sm">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Search </label>
          <input
            type="text"
            placeholder="Search by name or code..."
            value={q}
            onChange={e => setQ(e.target.value)}
            className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none transition-colors"
          />
        </div>
      </div>

      {/* Cyberpunk Table Registry Matrix */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Registry
          </span>
          <span className={`w-2 h-2 rounded-full ${isToday ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
                <th className="p-4 pl-6">Identity</th>
                <th className="p-4">Reference Code</th>
                <th className="p-4">Department</th>
                <th className="p-4 pr-6 text-center">Anomaly Flag (Late)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-xs font-bold uppercase tracking-widest text-slate-500 italic">
                    🚫 No matching entities found inside this node
                  </td>
                </tr>
              )}
              {filtered.map(e => {
                const isLate = lateIds.includes(e.id);
                return (
                  <tr 
                    key={e.id} 
                    className={`transition-all duration-150 ${
                      isLate 
                        ? 'bg-red-500/[0.04] hover:bg-red-500/[0.08]' 
                        : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <td className={`p-4 pl-6 font-bold ${isLate ? 'text-red-400' : 'text-white'}`}>{e.name}</td>
                    <td className="p-4 font-mono text-xs text-amber-500/80">{e.empCode}</td>
                    <td className="p-4 text-xs font-bold tracking-wide uppercase text-slate-400">{e.department}</td>
                    <td className="p-4 pr-6 text-center">
                      <div className="inline-flex items-center justify-center">
                        <label className="relative flex items-center justify-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isLate}
                            onChange={() => toggle(e.id, isLate)}
                            className="sr-only peer"
                          />
                          {/* Custom Neon Checkbox Box Layout */}
                          <div className="w-5 h-5 bg-space-900 border border-white/10 peer-checked:border-red-500 rounded-md transition-all flex items-center justify-center shadow-inner peer-checked:shadow-[0_0_10px_rgba(239,68,68,0.4)]">
                            <svg 
                              className={`w-3.5 h-3.5 stroke-red-500 transition-transform duration-150 ${isLate ? 'scale-100' : 'scale-0'}`}
                              fill="none" 
                              viewBox="0 0 24 24" 
                              strokeWidth="4"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          </div>
                        </label>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const Card = ({ title, value, subtitle, color, icon }) => (
  <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex items-center justify-between">
    <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
    <div className="space-y-1 z-10">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{title}</p>
      <p className={`text-3xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-r ${
        color === 'green' 
          ? 'from-emerald-400 to-teal-500' 
          : 'from-amber-400 to-orange-500'
      }`}>
        {value}
      </p>
      {subtitle && <p className="text-[10px] font-bold tracking-normal uppercase text-slate-500">{subtitle}</p>}
    </div>
    {icon && <div className="text-2xl opacity-60 group-hover:scale-110 transition-transform duration-200 z-10">{icon}</div>}
  </div>
);