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
const YEARS = Array.from({ length: currentYear - 2023 }, (_, i) => 2024 + i);

export default function Settlements() {
  const [rows, setRows]               = useState([]);
  const [inventory, setInventory]     = useState({ totalEverCollected: 0, totalSpent: 0, inventoryCurrentFunds: 0 });
  const [spentOn, setSpentOn]         = useState('');
  const [actualSpent, setActualSpent] = useState('');
  const [note, setNote]               = useState('');
  const [msg, setMsg]                 = useState('');
  const [err, setErr]                 = useState('');

  // Filter state
  const [view,  setView]  = useState('all'); // 'all' | 'week' | 'month'
  const [year,  setYear]  = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);

  const loadInventory = async () => {
    const { data: inv } = await api.get('/settlements/inventory');
    setInventory(inv);
  };

  const loadRows = async () => {
    const params = {};
    if (view === 'week') {
      params.view = 'week';
    } else if (view === 'month') {
      params.view  = 'month';
      params.year  = year;
      params.month = month;
    }
    const { data } = await api.get('/settlements', { params });
    setRows(data);
  };

  useEffect(() => {
    loadInventory();
  }, []);

  useEffect(() => {
    loadRows();
  }, [view, year, month]);

  const closeWeek = async (e) => {
    e.preventDefault();
    setMsg(''); setErr('');
    try {
      await api.post('/settlements/close', { spentOn, actualSpent, note });
      setSpentOn(''); setActualSpent(''); setNote('');
      setMsg('Settlement recorded successfully!');
      setTimeout(() => setMsg(''), 3000);
      loadInventory();
      loadRows();
    } catch (er) {
      setErr(er.response?.data?.message || 'Failed');
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto space-y-8">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">Financial Clearance Module</p>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">Treasury Settlements</h1>
        </div>
      </div>

      {/* 3 stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex items-center justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Collected</p>
            <p className="text-3xl font-black bg-linear-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent tracking-tight">
              ₹{inventory.totalEverCollected}
            </p>
          </div>
          <div className="text-2xl opacity-60 group-hover:scale-110 transition-transform duration-200">💎</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex items-center justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Spent</p>
            <p className="text-3xl font-black bg-linear-to-r from-orange-400 to-red-500 bg-clip-text text-transparent tracking-tight">
              ₹{inventory.totalSpent}
            </p>
          </div>
          <div className="text-2xl opacity-60 group-hover:scale-110 transition-transform duration-200">🕒</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex items-center justify-between border-emerald-500/20 bg-emerald-950/5">
          <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Inventory Balance</p>
            <p className="text-3xl font-black bg-linear-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent tracking-tight">
              ₹{inventory.inventoryCurrentFunds}
            </p>
          </div>
          <div className="text-2xl opacity-60 group-hover:scale-110 transition-transform duration-200">🪐</div>
        </div>
      </div>

      {/* Settlement Form */}
      <div className="bg-space-800/80 border border-white/10 rounded-2xl p-6 shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-white/[0.02] to-transparent pointer-events-none rounded-bl-full"></div>
        <h2 className="text-sm font-black uppercase tracking-widest text-white mb-1 flex items-center gap-2">
          <span className="w-1.5 h-3 bg-amber-500 rounded-xs"></span>
          Record a Settlement
        </h2>
        <p className="text-xs text-slate-500 mb-4 pl-4">
          Available to spend: <span className="text-emerald-400 font-bold">₹{inventory.inventoryCurrentFunds}</span>
        </p>

        <form onSubmit={closeWeek} className="space-y-4">
          {msg && (
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl">
              ✅ {msg}
            </div>
          )}
          {err && (
            <div className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl">
              🚨 {err}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Spent On *</label>
              <input
                className="bg-space-900 border border-white/5 focus:border-amber-500 p-3 rounded-xl outline-none transition-all text-sm font-medium text-white shadow-inner"
                placeholder="e.g. Pizza party"
                value={spentOn}
                onChange={e => setSpentOn(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex justify-between">
                <span>Amount Spent (₹) *</span>
                <span className="text-slate-500 tracking-normal font-medium lowercase">max ₹{inventory.inventoryCurrentFunds}</span>
              </label>
              <input
                type="number"
                min="1"
                max={inventory.inventoryCurrentFunds}
                className="bg-space-900 border border-white/5 focus:border-amber-500 p-3 rounded-xl outline-none transition-all text-sm font-medium text-white shadow-inner font-mono"
                placeholder={`e.g. 100 (max ₹${inventory.inventoryCurrentFunds})`}
                value={actualSpent}
                onChange={e => setActualSpent(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Notes (Optional)</label>
            <textarea
              className="bg-space-900 border border-white/5 focus:border-amber-500 p-3 rounded-xl outline-none transition-all text-sm font-medium text-white shadow-inner resize-none"
              placeholder="Any notes..."
              value={note}
              onChange={e => setNote(e.target.value)}
              rows={2}
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={inventory.inventoryCurrentFunds <= 0}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-lg cursor-pointer
                ${inventory.inventoryCurrentFunds <= 0
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-linear-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white shadow-red-500/10 hover:shadow-red-500/20'
                }`}
            >
              ⚠️ Record Settlement
            </button>
            {inventory.inventoryCurrentFunds <= 0 && (
              <p className="text-xs text-red-400 mt-2">No funds available in inventory to settle.</p>
            )}
          </div>
        </form>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3 items-end bg-space-800/80 border border-white/10 rounded-2xl p-4">
        <div className="flex flex-col space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">View</label>
          <div className="flex bg-space-900 border border-white/5 rounded-xl p-1">
            {['all', 'week', 'month'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  view === v ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
                }`}
              >{v === 'all' ? 'All Time' : v === 'week' ? 'This Week' : 'Monthly'}</button>
            ))}
          </div>
        </div>

        {view === 'month' && (
          <>
            <div className="flex flex-col space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Year</label>
              <select
                value={year}
                onChange={e => setYear(Number(e.target.value))}
                className="bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer [color-scheme:dark]"
              >
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div className="flex flex-col space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Month</label>
              <select
                value={month}
                onChange={e => setMonth(Number(e.target.value))}
                className="bg-space-900 border border-white/5 focus:border-amber-500 p-2.5 rounded-xl text-xs font-semibold text-white outline-none cursor-pointer [color-scheme:dark]"
              >
                {MONTHS.map(m => <option key={m.v} value={m.v}>{m.l}</option>)}
              </select>
            </div>
          </>
        )}
      </div>

      {/* Settlements Table */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Settlement Records
            {view === 'week' && ' — This Week'}
            {view === 'month' && ` — ${MONTHS.find(m => m.v === month)?.l} ${year}`}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
                <th className="p-4 pl-6">Date Recorded</th>
                <th className="p-4">Week Range</th>
                <th className="p-4">Amount Spent</th>
                <th className="p-4">Spent On</th>
                <th className="p-4 pr-6">Recorded By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-xs font-bold uppercase tracking-widest text-slate-500 italic">
                    🚫 No settlements found for this period
                  </td>
                </tr>
              )}
              {rows.map(r => (
                <tr key={r.id} className="transition-all duration-150 hover:bg-white/[0.02]">
                  <td className="p-4 pl-6 text-slate-400 font-mono text-xs">
                    {dayjs(r.createdAt).format('DD MMM YYYY, hh:mm A')}
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-400">
                    {dayjs(r.weekStart).format('DD MMM')} → {dayjs(r.weekEnd).format('DD MMM YYYY')}
                  </td>
                  <td className="p-4 font-mono font-bold text-orange-400">
                    ₹{r.actualSpent ?? 0}
                  </td>
                  <td className="p-4 font-semibold text-slate-200 max-w-[200px] truncate">
                    {r.spentOn || <span className="text-slate-600">—</span>}
                  </td>
                  <td className="p-4 pr-6 text-xs font-bold uppercase tracking-widest text-slate-500 font-mono">
                    {r.settledBy}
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