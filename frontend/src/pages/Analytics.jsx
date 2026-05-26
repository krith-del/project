import { useEffect, useState } from 'react';
import api from '../api/axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts';

export default function Analytics() {
  const [board, setBoard]       = useState([]);
  const [monthly, setMonthly]   = useState([]);
  const [punctual, setPunctual] = useState([]);

  useEffect(() => {
    api.get('/analytics/leaderboard').then(r => setBoard(r.data));
    api.get('/analytics/monthly').then(r => setMonthly(r.data));
    api.get('/analytics/punctual').then(r => setPunctual(r.data));
  }, []);

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Analytics</h1>

      <section className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Top contributors this month</h2>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={board.map(b => ({
            name: b.Employee?.name, total: Number(b.dataValues?.totalPaid ?? b.totalPaid),
          }))}>
            <XAxis dataKey="name" /><YAxis /><Tooltip />
            <Bar dataKey="total" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Last 6 months trend</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={monthly.map(m => ({
            month: m.dataValues?.month ?? m.month,
            total: Number(m.dataValues?.total ?? m.total),
          }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" /><YAxis /><Tooltip />
            <Line type="monotone" dataKey="total" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <section className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Most punctual this month 🏆</h2>
        <ul className="list-disc pl-6">
          {punctual.map(p => <li key={p.id}>{p.name}</li>)}
          {punctual.length === 0 && <li>Nobody — everyone was late at least once!</li>}
        </ul>
      </section>
    </div>
  );
}