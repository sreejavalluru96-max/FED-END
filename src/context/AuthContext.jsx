import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const loggedUser = { email, name: email.split('@')[0], avatar: email[0].toUpperCase() };
    setUser(loggedUser);
    setIsLoading(false);
    return loggedUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = { user, isLoading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}