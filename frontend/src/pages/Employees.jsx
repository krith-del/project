import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Employees() {
  const [list,setList]=useState([]); const [form,setForm]=useState({name:'',empCode:'',department:''}); const [editId,setEditId]=useState(null);
  const load = () => api.get('/employees').then(r=>setList(r.data));
  useEffect(()=>{ load(); },[]);

  const save = async e => {
    e.preventDefault();
    if (editId) await api.put(`/employees/${editId}`, form);
    else await api.post('/employees', form);
    setForm({name:'',empCode:'',department:''}); setEditId(null); load();
  };
  const edit = e => { setForm({name:e.name,empCode:e.empCode,department:e.department}); setEditId(e.id); };
  const del  = async id => { if(confirm('Delete?')){ await api.delete(`/employees/${id}`); load(); } };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Employees</h1>
      <form onSubmit={save} className="bg-white p-4 rounded shadow mb-6 flex gap-2 flex-wrap">
        <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
        <input className="border p-2 rounded" placeholder="Emp Code" value={form.empCode} onChange={e=>setForm({...form,empCode:e.target.value})} required/>
        <input className="border p-2 rounded" placeholder="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})}/>
        <button className="bg-slate-900 text-white px-4 rounded">{editId?'Update':'Add'}</button>
      </form>
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-slate-100"><tr><th className="p-3 text-left">Name</th><th className="p-3">Code</th><th className="p-3">Dept</th><th className="p-3">Actions</th></tr></thead>
        <tbody>{list.map(e=>(
          <tr key={e.id} className="border-t">
            <td className="p-3">{e.name}</td><td className="p-3">{e.empCode}</td><td className="p-3">{e.department}</td>
            <td className="p-3 space-x-2">
              <button onClick={()=>edit(e)} className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
              <button onClick={()=>del(e.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </td>
          </tr>))}</tbody>
      </table>
    </div>
  );
}