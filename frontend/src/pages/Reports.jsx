import { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import dayjs from 'dayjs';

const MONTHS = [
  { v: 1, l: 'January' }, { v: 2, l: 'February' }, { v: 3, l: 'March' },
  { v: 4, l: 'April' },   { v: 5, l: 'May' },       { v: 6, l: 'June' },
  { v: 7, l: 'July' },    { v: 8, l: 'August' },    { v: 9, l: 'September' },
  { v: 10, l: 'October' },{ v: 11, l: 'November' }, { v: 12, l: 'December' },
];

const currentYear  = dayjs().year();
const currentMonth = dayjs().month() + 1;
const YEARS = Array.from({ length: currentYear - 2023 }, (_, i) => 2024 + i);

export default function Reports() {
  const [view,  setView]  = useState('monthly');
  const [year,  setYear]  = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);
  const [data,  setData]  = useState([]);
  const [range, setRange] = useState({ start: '', end: '' });
  const [tooltip, setTooltip] = useState({ visible: false, dates: [], x: 0, y: 0 });

  const loadWeekly = async () => {
    const { data: r } = await api.get('/reports/weekly');
    setData(r.data);
    setRange({ start: r.start, end: r.end });
  };

  const loadMonthly = async () => {
    const { data: r } = await api.get('/reports/monthly', { params: { year, month } });
    setData(r.data);
    setRange({ start: r.start, end: r.end });
  };

  useEffect(() => {
    if (view === 'weekly') loadWeekly();
    else loadMonthly();
  }, [view, year, month]);

  const showTooltip = useCallback((e, dates) => {
    if (!dates || dates.length === 0) return;
    setTooltip({ visible: true, dates, x: e.clientX + 14, y: e.clientY + 14 });
  }, []);

  const moveTooltip = useCallback((e) => {
    setTooltip(prev => prev.visible ? { ...prev, x: e.clientX + 14, y: e.clientY + 14 } : prev);
  }, []);

  const hideTooltip = useCallback(() => {
    setTooltip(prev => ({ ...prev, visible: false }));
  }, []);

  const totalFund = data.reduce((s, r) => s + Number(r.total || 0), 0);

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto space-y-8 text-slate-300 selection:bg-amber-500 selection:text-space-900">

      {/* Cyberpunk Top Header Block */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">System Audits & Metrics</p>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">Operational Reports</h1>
        </div>
        <div className="bg-space-800/80 border border-white/10 rounded-xl px-4 py-2 flex items-center shadow-inner self-start lg:self-center">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400 font-mono">
            🛰️ Range Matrix: {range.start ? `${range.start} → ${range.end}` : 'Loading Chronology...'}
          </span>
        </div>
      </div>

      {/* Global Floating Telemetry Tooltip Frame */}
      {tooltip.visible && (
        <div
          style={{ position: 'fixed', top: tooltip.y, left: tooltip.x, zIndex: 9999 }}
          className="bg-gray-900 border border-white/10 text-slate-200 text-xs rounded-xl shadow-2xl p-3 w-52 pointer-events-none backdrop-blur-md transition-transform duration-75"
        >
          <div className="font-black uppercase text-[10px] tracking-widest text-amber-500 mb-2 border-b border-white/5 pb-1">
            Late on:
          </div>
          <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
            {tooltip.dates.map((d, i) => (
              <div key={i} className="font-mono text-[11px] text-slate-300 flex justify-between">
                <span>{dayjs(d).format('DD MMM YYYY')}</span>
                <span className="text-orange-400 font-bold">({dayjs(d).format('ddd')})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chrono Control Dimension Panel */}
      <div className="flex flex-wrap gap-4 items-end bg-space-800/80 border border-white/10 rounded-2xl p-4 shadow-inner">
        <div className="flex flex-col space-y-1.5 min-w-[200px]">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Report Dimension</label>
          <div className="flex bg-space-900 border border-white/5 rounded-xl p-1 shadow-inner">
            <button
              onClick={() => setView('weekly')}
              className={`flex-1 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                view === 'weekly' ? 'bg-amber-500 text-space-900 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => setView('monthly')}
              className={`flex-1 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                view === 'monthly' ? 'bg-amber-500 text-space-900 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {view === 'monthly' && (
          <>
            <div className="flex flex-col space-y-1.5 flex-1 min-w-[120px]">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Year</label>
              <select 
                value={year} 
                onChange={e => setYear(Number(e.target.value))} 
                className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer transition-colors [color-scheme:dark]"
              >
                {YEARS.map(y => <option key={y} value={y} className="bg-space-900 text-white">{y}</option>)}
              </select>
            </div>
            
            <div className="flex flex-col space-y-1.5 flex-1 min-w-[140px]">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Month</label>
              <select 
                value={month} 
                onChange={e => setMonth(Number(e.target.value))} 
                className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer transition-colors [color-scheme:dark]"
              >
                {MONTHS.map(m => <option key={m.v} value={m.v} className="bg-space-900 text-white">{m.l}</option>)}
              </select>
            </div>
          </>
        )}
      </div>

      {/* Grid Dashboard Aggregates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex items-center justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Flagged Anomalies</p>
            <p className="text-3xl font-black bg-linear-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent tracking-tight">
              {data.length} <span className="text-xs text-slate-500 font-bold tracking-normal uppercase">Active Entries</span>
            </p>
          </div>
          <div className="text-2xl opacity-60 group-hover:scale-110 transition-transform duration-200">🕒</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex items-center justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Aggregated Penalties</p>
            <p className="text-3xl font-black bg-linear-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent tracking-tight">
              ₹{totalFund} <span className="text-xs text-slate-500 font-bold tracking-normal uppercase">Total Vault Balance</span>
            </p>
          </div>
          <div className="text-2xl opacity-60 group-hover:scale-110 transition-transform duration-200">⚡</div>
        </div>
      </div>

      {/* Futuristic Registry Row Matrix View */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Quantum Analytics Index
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
                <th className="p-4 pl-6">Profile Identity</th>
                <th className="p-4">Reference Code</th>
                <th className="p-4">Incident Count</th>
                <th className="p-4">Operational Toll</th>
                <th className="p-4 pr-6">Temporal Matrix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
              {data.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-xs font-bold uppercase tracking-widest text-slate-500 italic">
                    🚫 No historical anomalies captured in this quadrant
                  </td>
                </tr>
              )}
              {data.map((x, i) => (
                <tr key={i} className="transition-all duration-150 hover:bg-white/[0.02]">
                  <td className="p-4 pl-6 font-bold text-white">{x.Employee?.name}</td>
                  <td className="p-4 font-mono text-xs text-amber-500/80">{x.Employee?.empCode}</td>
                  <td className="p-4">
                    <span className="bg-space-700/60 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md text-xs font-bold font-mono">
                      {x.days} Days
                    </span>
                  </td>
                  <td className="p-4 font-mono font-bold text-emerald-400">₹{x.total}</td>
                  <td className="p-4 pr-6">
                    {x.lateDates?.length > 0 ? (
                      <span
                        className="inline-block bg-space-800 hover:bg-space-700 text-slate-400 hover:text-white border border-white/5 hover:border-white/20 text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-lg cursor-pointer select-none transition-all"
                        onMouseEnter={(e) => showTooltip(e, x.lateDates)}
                        onMouseMove={moveTooltip}
                        onMouseLeave={hideTooltip}
                      >
                        📅 {x.lateDates.length} Records
                      </span>
                    ) : (
                      <span className="text-slate-600 font-mono text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}