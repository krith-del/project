import { useEffect, useState } from 'react';
import api from '../api/axios';
import dayjs from 'dayjs';

export default function Dashboard() {
  const [emps,setEmps]=useState([]); const [today,setToday]=useState([]);
  const [week,setWeek]=useState({total:0,count:0}); const [q,setQ]=useState('');

  const load = async () => {
    const [e,t,w] = await Promise.all([
      api.get('/employees'), api.get('/late/today'), api.get('/late/week-total')
    ]);
    setEmps(e.data); setToday(t.data); setWeek(w.data);
  };
  useEffect(()=>{ load(); },[]);

  const toggle = async (id, isLate) => {
    if (isLate) await api.post('/late/unmark', { employeeId: id });
    else {
      try { await api.post('/late/mark', { employeeId: id }); }
      catch(e){ alert(e.response?.data?.error || 'Error'); }
    }
    load();
  };

  const filtered = emps.filter(e =>
    e.name.toLowerCase().includes(q.toLowerCase()) || e.empCode.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard — {dayjs().format('dddd, DD MMM YYYY')}</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card title="This Week's Fund" value={`₹${week.total}`} />
        <Card title="Late Entries This Week" value={week.count} />
        <Card title="Total Employees" value={emps.length} />
      </div>
      <input className="border p-2 rounded mb-4 w-full max-w-sm"
        placeholder="Search by name or code..." value={q} onChange={e=>setQ(e.target.value)} />
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-slate-100"><tr>
          <th className="p-3 text-left">Name</th><th className="p-3 text-left">Code</th>
          <th className="p-3 text-left">Department</th><th className="p-3">Late Today?</th>
        </tr></thead>
        <tbody>{filtered.map(e=>{
          const isLate = today.includes(e.id);
          return <tr key={e.id} className="border-t">
            <td className="p-3">{e.name}</td><td className="p-3">{e.empCode}</td>
            <td className="p-3">{e.department}</td>
            <td className="p-3 text-center">
              <input type="checkbox" checked={isLate} onChange={()=>toggle(e.id,isLate)} className="w-5 h-5"/>
            </td>
          </tr>;
        })}</tbody>
      </table>
    </div>
  );
}
const Card = ({title,value}) =>
  <div className="bg-white p-4 rounded shadow"><p className="text-slate-500 text-sm">{title}</p><p className="text-3xl font-bold">{value}</p></div>;