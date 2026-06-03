import { useEffect, useState } from 'react';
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
const currentDay   = dayjs().date();
const YEARS = Array.from({ length: currentYear - 2023 }, (_, i) => 2024 + i);

export default function History() {
  const [list, setList]       = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState('month');
  const [year,  setYear]  = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);
  const [day,   setDay]   = useState(currentDay);

  const daysInMonth = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).daysInMonth();
  const DAYS = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const load = async () => {
    setLoading(true);
    let params = {};
    if (filterType === 'year')  params = { year };
    if (filterType === 'month') params = { year, month };
    if (filterType === 'day')   params = { year, month, day };
    const { data } = await api.get('/reports/history', { params });
    setList(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filterType, year, month, day]);

  const totalAmount = list.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* History Top Header Block */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">Archive & Analytics</p>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">
            Historical Ledger
          </h1>
        </div>

        {/* Live Metrics Quick View */}
        <div className="grid grid-cols-2 gap-4 sm:w-auto w-full">
          <div className="glass-panel px-4 py-2.5 rounded-xl min-w-[140px]">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Total Entries</p>
            <p className="text-lg font-black bg-linear-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent tracking-tight">
              {loading ? '...' : list.length}
            </p>
          </div>
          <div className="glass-panel px-4 py-2.5 rounded-xl min-w-[140px]">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Aggregated Sum</p>
            <p className="text-lg font-black bg-linear-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent tracking-tight">
              {loading ? '...' : `₹${totalAmount}`}
            </p>
          </div>
        </div>
      </div>

      {/* Chrono Navigation Matrix Panel */}
      <div className="flex flex-wrap gap-4 items-end bg-space-800/80 border border-white/10 rounded-2xl p-4 shadow-inner">
        <div className="flex flex-col space-y-1.5 flex-1 min-w-[140px]">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Filter Domain</label>
          <div className="relative">
            <select 
              value={filterType} 
              onChange={e => setFilterType(e.target.value)} 
              className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-amber-500 outline-none cursor-pointer transition-colors appearance-none [color-scheme:dark]"
            >
              <option value="year">Year Matrix</option>
              <option value="month">Month Matrix</option>
              <option value="day">Day Matrix</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col space-y-1.5 flex-1 min-w-[100px]">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Year</label>
          <select 
            value={year} 
            onChange={e => setYear(Number(e.target.value))} 
            className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer transition-colors [color-scheme:dark]"
          >
            {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        {(filterType === 'month' || filterType === 'day') && (
          <div className="flex flex-col space-y-1.5 flex-1 min-w-[120px]">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Month</label>
            <select 
              value={month} 
              onChange={e => setMonth(Number(e.target.value))} 
              className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer transition-colors [color-scheme:dark]"
            >
              {MONTHS.map(m => <option key={m.v} value={m.v}>{m.l}</option>)}
            </select>
          </div>
        )}

        {filterType === 'day' && (
          <div className="flex flex-col space-y-1.5 flex-1 min-w-[100px]">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Day</label>
            <select 
              value={day} 
              onChange={e => setDay(Number(e.target.value))} 
              className="w-full bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer transition-colors [color-scheme:dark]"
            >
              {DAYS.map(d => <option key={d} value={d}>{String(d).padStart(2,'0')}</option>)}
            </select>
          </div>
        )}

        <div className="ml-auto flex items-center pr-2 self-center h-10">
          {loading && (
            <span className="text-xs font-black uppercase tracking-widest text-amber-500 animate-pulse">
              🔄 Syncing Record Matrix...
            </span>
          )}
        </div>
      </div>

      {/* Futuristic Row Matrix View */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Database Archive Index
          </span>
          <span className={`w-2 h-2 rounded-full ${loading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
                <th className="p-4 pl-6">Temporal Timestamp</th>
                <th className="p-4">Profile Identity</th>
                <th className="p-4 text-right pr-6">Quantum Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
              {list.length === 0 && !loading && (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-xs font-bold uppercase tracking-widest text-slate-500 italic">
                    🚫 No operational entries found in this vector
                  </td>
                </tr>
              )}
              {list.map(e => (
                <tr key={e.id} className="transition-all duration-150 hover:bg-white/[0.02]">
                  <td className="p-4 pl-6 text-slate-400">
                    {dayjs(e.date).format('DD MMM YYYY')} 
                    <span className="text-[10px] uppercase font-black tracking-wider text-slate-600 ml-1.5">
                      ({dayjs(e.date).format('ddd')})
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">{e.Employee?.name}</td>
                  <td className="p-4 text-right pr-6 font-mono text-sm font-bold text-amber-500/90">
                    ₹{e.amount}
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