import { createContext, useContext, useState, useCallback } from 'react';
import { loginHandler as apiLogin, registerHandler as apiRegister } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [handler, setHandler] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cd_handler')); } catch { return null; }
  });

  const login = useCallback(async (email, password) => {
    const res = await apiLogin({ email, password });
    const { handler: h, token } = res.data;
    localStorage.setItem('cd_token', token);
    localStorage.setItem('cd_handler', JSON.stringify(h));
    setHandler(h);
    return h;
  }, []);

  const register = useCallback(async (formData) => {
    const res = await apiRegister(formData);
    const { handler: h, token } = res.data;
    localStorage.setItem('cd_token', token);
    localStorage.setItem('cd_handler', JSON.stringify(h));
    setHandler(h);
    return h;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('cd_token');
    localStorage.removeItem('cd_handler');
    setHandler(null);
  }, []);

  return (
    <AuthContext.Provider value={{ handler, login, register, logout, isAuthenticated: !!handler }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
