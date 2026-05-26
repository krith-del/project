import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { admin, logout } = useAuth();
  const nav = useNavigate();
  if (!admin) return null;
  return (
    <nav className="bg-slate-900 text-white px-6 py-3 flex gap-4 items-center">
      <span className="font-bold">🍿 Snack Fund</span>
      <Link to="/" className="hover:underline">Dashboard</Link>
      <Link to="/employees" className="hover:underline">Employees</Link>
      <Link to="/reports" className="hover:underline">Reports</Link>
      <Link to="/history" className="hover:underline">History</Link>
      <Link to="/settings" className="hover:underline">Settings</Link>
      <Link to="/settlements" className="hover:underline">Settlements</Link>
      <Link to="/analytics" className="hover:underline">LeaderBoard</Link>
      <Link to="/change-password" className="hover:underline">Change Password</Link>
      <span className="ml-auto text-sm">{admin.email}</span>
      <button onClick={() => { logout(); nav('/login'); }}
        className="bg-red-500 px-3 py-1 rounded">Logout</button>
    </nav>
  );
}