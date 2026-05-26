import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [r,setR]=useState({data:[],start:'',end:''});
  useEffect(()=>{ api.get('/reports/weekly').then(x=>setR(x.data)); },[]);
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-2">Weekly Report</h1>
      <p className="mb-4 text-slate-600">{r.start} → {r.end}</p>
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-slate-100"><tr><th className="p-3 text-left">Employee</th><th className="p-3">Code</th><th className="p-3">Days Late</th><th className="p-3">Total ₹</th></tr></thead>
        <tbody>{r.data.map((x,i)=>(
          <tr key={i} className="border-t">
            <td className="p-3">{x.Employee?.name}</td><td className="p-3">{x.Employee?.empCode}</td>
            <td className="p-3 text-center">{x.days}</td><td className="p-3 text-center">₹{x.total}</td>
          </tr>))}</tbody>
      </table>
    </div>
  );
}