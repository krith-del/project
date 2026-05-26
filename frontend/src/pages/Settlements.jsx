import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Settlements() {
  const [rows, setRows] = useState([]);
  const [spentOn, setSpentOn] = useState('');
  const [note, setNote] = useState('');

  const load = async () => {
    const { data } = await api.get('/settlements');
    setRows(data);
  };
  useEffect(() => { load(); }, []);

  const closeWeek = async (e) => {
    e.preventDefault();
    try {
      await api.post('/settlements/close', { spentOn, note });
      setSpentOn(''); setNote('');
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Weekly Settlements</h1>

      <form onSubmit={closeWeek} className="bg-white p-4 rounded shadow mb-6 space-y-3">
        <h2 className="font-semibold">Close current week</h2>
        <input className="border p-2 w-full rounded" placeholder="Spent on (e.g. Pizza party)"
               value={spentOn} onChange={e => setSpentOn(e.target.value)} required />
        <textarea className="border p-2 w-full rounded" placeholder="Notes (optional)"
                  value={note} onChange={e => setNote(e.target.value)} />
        <button className="bg-red-600 text-white px-4 py-2 rounded">Close & Archive Week</button>
      </form>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-2">Week</th><th>Total</th><th>Late count</th>
            <th>Spent on</th><th>By</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id} className="border-t">
              <td className="p-2">{r.weekStart} → {r.weekEnd}</td>
              <td>₹{r.totalAmount}</td>
              <td>{r.lateCount}</td>
              <td>{r.spentOn}</td>
              <td>{r.settledBy}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}