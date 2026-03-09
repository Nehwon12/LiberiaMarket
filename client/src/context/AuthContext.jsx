import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem('liberia_market_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/users/me');
        setUser(data);
      } catch {
        localStorage.removeItem('liberia_market_token');
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const login = async (identifier, password) => {
    const { data } = await api.post('/auth/login', { identifier, password });
    localStorage.setItem('liberia_market_token', data.token);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    localStorage.setItem('liberia_market_token', data.token);
    setUser(data.user);
    return data;
  };

  const socialLogin = async (provider) => {
    const mockPayload = {
      fullName: 'Social User',
      email: `${Date.now()}@${provider}.user`,
      socialProvider: provider,
      socialId: `${provider}-${Date.now()}`,
    };
    const { data } = await api.post('/auth/social-login', mockPayload);
    localStorage.setItem('liberia_market_token', data.token);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('liberia_market_token');
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, login, register, socialLogin, logout, setUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
