import { useEffect, useState } from 'react';
import api from '../api/axios';
import dayjs from 'dayjs';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts';

const MONTHS = [
  { v: 1, l: 'January' }, { v: 2, l: 'February' }, { v: 3, l: 'March' },
  { v: 4, l: 'April' },   { v: 5, l: 'May' },       { v: 6, l: 'June' },
  { v: 7, l: 'July' },    { v: 8, l: 'August' },    { v: 9, l: 'September' },
  { v: 10, l: 'October' },{ v: 11, l: 'November' }, { v: 12, l: 'December' },
];

const currentYear  = dayjs().year();
const currentMonth = dayjs().month() + 1;
const YEARS = Array.from({ length: currentYear - 2023 }, (_, i) => 2024 + i);

export default function Analytics() {
  const [lbYear,  setLbYear]  = useState(currentYear);
  const [lbMonth, setLbMonth] = useState(currentMonth);
  const [board,   setBoard]   = useState([]);
  const [trendYear, setTrendYear] = useState(currentYear);
  const [yearly,    setYearly]    = useState([]);
  const [punctual,  setPunctual]  = useState([]);

  const loadLeaderboard = async () => {
    const { data } = await api.get('/analytics/leaderboard', { params: { year: lbYear, month: lbMonth } });
    setBoard(data);
    const { data: p } = await api.get('/analytics/punctual', { params: { year: lbYear, month: lbMonth } });
    setPunctual(p);
  };

  const loadYearly = async () => {
    const { data } = await api.get('/analytics/yearly', { params: { year: trendYear } });
    setYearly(data.rows);
  };

  useEffect(() => { loadLeaderboard(); }, [lbYear, lbMonth]);
  useEffect(() => { loadYearly(); }, [trendYear]);

  const barData = board.map(b => ({
    name:  b.Employee?.name || b['Employee.name'] || '?',
    total: Number(b.dataValues?.totalPaid ?? b.totalPaid ?? 0),
    days:  Number(b.dataValues?.lateCount  ?? b.lateCount  ?? 0),
  }));

  const allMonths = MONTHS.map(m => {
    const key   = `${trendYear}-${String(m.v).padStart(2,'0')}`;
    const found = yearly.find(r => (r.dataValues?.month ?? r.month) === key);
    return {
      month: m.l.slice(0, 3),
      total: found ? Number(found.dataValues?.total ?? found.total) : 0,
      count: found ? Number(found.dataValues?.count ?? found.count) : 0,
    };
  });

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Analytics Top Header Block */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">Core Telemetry Diagnostics</p>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">
            System Analytics
          </h1>
        </div>
      </div>

      {/* Top Contributors Chart Section */}
      <section className="glass-panel rounded-2xl overflow-hidden shadow-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span className="w-1.5 h-3 bg-red-500 rounded-xs"></span>
            Anomaly Distribution Matrix — Contributors
          </h2>
          <div className="flex gap-2 bg-space-800/80 p-1 border border-white/10 rounded-xl shadow-inner">
            <select 
              value={lbYear} 
              onChange={e => setLbYear(Number(e.target.value))} 
              className="bg-transparent text-xs font-semibold text-white p-1.5 px-3 outline-none cursor-pointer [color-scheme:dark]"
            >
              {/* Added bg-slate-900 text-white to style the dropdown choices explicitly */}
              {YEARS.map(y => <option key={y} value={y} className="bg-slate-900 text-white">{y}</option>)}
            </select>
            <select 
              value={lbMonth} 
              onChange={e => setLbMonth(Number(e.target.value))} 
              className="bg-transparent text-xs font-semibold text-amber-500 border-l border-white/5 p-1.5 px-3 outline-none cursor-pointer [color-scheme:dark]"
            >
              {/* Added bg-slate-900 text-white to style the dropdown choices explicitly */}
              {MONTHS.map(m => <option key={m.v} value={m.v} className="bg-slate-900 text-white">{m.l}</option>)}
            </select>
          </div>
        </div>

        {barData.length === 0 ? (
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center py-12 italic">
            🚫 No anomaly vectors recorded in this operational month
          </p>
        ) : (
          <div className="w-full">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10, fontWeight: 700 }} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fontSize: 10, fontClassName: 'font-mono' }} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b0f19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#f59e0b', fontWeight: 900, fontSize: '11px', textTransform: 'uppercase', tracking: 'wider' }}
                  itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 500 }}
                  formatter={(val) => [`₹${val}`, 'Quantum Allocated']} 
                />
                <Bar dataKey="total" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {barData.length > 0 && (
          <div className="overflow-x-auto border border-white/5 rounded-xl bg-white/[0.01]">
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-left border-b border-white/5 bg-white/[0.01]">
                  <th className="p-3 pl-5">Profile Identity</th>
                  <th className="p-3">Incident Count</th>
                  <th className="p-3 text-right pr-5">Toll Contributed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium text-sm text-slate-300">
                {barData.map((b, i) => (
                  <tr key={i} className="transition-all duration-150 hover:bg-white/[0.02]">
                    <td className="p-3 pl-5 font-bold text-white">{b.name}</td>
                    <td className="p-3">
                      <span className="bg-space-700/60 text-slate-300 border border-white/5 px-2 py-0.5 rounded-md text-xs font-mono">
                        {b.days} Days
                      </span>
                    </td>
                    <td className="p-3 text-right pr-5 font-mono text-sm font-bold text-orange-400">₹{b.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Year-Wise Trend Line Section */}
      <section className="glass-panel rounded-2xl overflow-hidden shadow-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span className="w-1.5 h-3 bg-blue-500 rounded-xs"></span>
            Macro Temporal Waveform — Year-wise Trend
          </h2>
          <div className="bg-space-800/80 p-1 border border-white/10 rounded-xl shadow-inner self-start sm:self-auto">
            <select 
              value={trendYear} 
              onChange={e => setTrendYear(Number(e.target.value))} 
              className="bg-transparent text-xs font-semibold text-white p-1.5 px-3 outline-none cursor-pointer [color-scheme:dark]"
            >
              {/* Added bg-slate-900 text-white to style the dropdown choices explicitly */}
              {YEARS.map(y => <option key={y} value={y} className="bg-slate-900 text-white">{y}</option>)}
            </select>
          </div>
        </div>

        <div className="w-full">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={allMonths} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 10, fontWeight: 700 }} tickLine={false} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10, fontClassName: 'font-mono' }} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0b0f19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                labelStyle={{ color: '#3b82f6', fontWeight: 900, fontSize: '11px', textTransform: 'uppercase', tracking: 'wider' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 500 }}
                formatter={(val) => [`₹${val}`, 'Treasury Delta']} 
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#3b82f6" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#1e3a8a', stroke: '#60a5fa', strokeWidth: 2 }} 
                activeDot={{ r: 6, fill: '#3b82f6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Punctuality Vault List Section */}
      <section className="glass-panel rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4">
        <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-white/5 pb-4">
          <span className="w-1.5 h-3 bg-emerald-500 rounded-xs animate-pulse"></span>
          Absolute Punctuality Vault — {MONTHS.find(m => m.v === lbMonth)?.l} {lbYear} 🏆
        </h2>
        
        {punctual.length === 0 ? (
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 italic py-2 pl-2">
            🚫 Zero Matches — Total compromise detected: everyone deviated at least once.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {punctual.map(p => (
              <div key={p.id} className="flex items-center justify-between bg-space-800/50 border border-white/5 hover:border-emerald-500/20 px-4 py-3 rounded-xl transition-all">
                <span className="text-sm font-bold text-white">{p.name}</span>
                <span className="font-mono text-[10px] uppercase font-black tracking-wider text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                  {p.empCode}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}