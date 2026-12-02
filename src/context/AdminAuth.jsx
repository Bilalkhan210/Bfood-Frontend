import React, { createContext, useContext, useState } from 'react';

export const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return localStorage.getItem('xfoodie-admin') || null;
    } catch (e) {
      return null;
    }
  });

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('xfoodie-admin');
  };

  const isAdminLoggedIn = () => {
    return user !== null;
  };

  return (
    <AdminAuthContext.Provider value={{ user, login, logout, isAdminLoggedIn }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);