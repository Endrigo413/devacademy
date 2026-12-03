import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionStorage.getItem('devacademy.token')) {
      setLoading(false);
      return;
    }
    api('/profile')
      .then(setUser)
      .catch(() => {
        sessionStorage.removeItem('devacademy.token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const result = await api('/login', { method: 'POST', body: { email, password } });
    sessionStorage.setItem('devacademy.token', result.token);
    const profile = await api('/profile');
    setUser(profile);
    return profile;
  }

  async function register(name, email, password) {
    await api('/register', { method: 'POST', body: { name, email, password } });
    return login(email, password);
  }

  function logout() {
    sessionStorage.removeItem('devacademy.token');
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout, refreshProfile: () => api('/profile').then(setUser) }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth precisa estar dentro de AuthProvider.');
  return context;
}
