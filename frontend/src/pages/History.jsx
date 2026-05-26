import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function History() {
  const [list,setList]=useState([]);
  useEffect(()=>{ api.get('/reports/history').then(r=>setList(r.data)); },[]);
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">History (last 200)</h1>
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-slate-100"><tr><th className="p-3">Date</th><th className="p-3">Employee</th><th className="p-3">Amount</th></tr></thead>
        <tbody>{list.map(e=>(
          <tr key={e.id} className="border-t">
            <td className="p-3 text-center">{e.date}</td>
            <td className="p-3">{e.Employee?.name}</td>
            <td className="p-3 text-center">₹{e.amount}</td>
          </tr>))}</tbody>
      </table>
    </div>
  );
}