import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email,setE]=useState(''); const [password,setP]=useState(''); const [err,setErr]=useState('');

  const submit = async e => {
    e.preventDefault();
    try { await login(email,password); nav('/'); }
    catch(e){ setErr(e.response?.data?.error || 'Login failed'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form onSubmit={submit} className="bg-white p-8 rounded shadow w-96 space-y-3">
        <h1 className="text-2xl font-bold">Admin Login</h1>
        {err && <p className="text-red-500 text-sm">{err}</p>}
        <input className="border p-2 w-full rounded" placeholder="Email" value={email} onChange={e=>setE(e.target.value)} />
        <input className="border p-2 w-full rounded" placeholder="Password" type="password" value={password} onChange={e=>setP(e.target.value)} />
        <button className="bg-slate-900 text-white px-4 py-2 rounded w-full">Login</button>
        
      </form>
    </div>
  );
}