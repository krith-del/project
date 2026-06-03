import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) return setLoading(false);
    api.get('/auth/me').then(r => setAdmin(r.data)).catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token); setAdmin(data.admin);
  };
  const signup = async (email, password, name) => {
    const { data } = await api.post('/auth/signup', { email, password, name });
    localStorage.setItem('token', data.token); setAdmin(data.admin);
  };
  const logout = () => { localStorage.removeItem('token'); setAdmin(null); };

  return <Ctx.Provider value={{ admin, login, signup, logout, loading }}>{children}</Ctx.Provider>;
}