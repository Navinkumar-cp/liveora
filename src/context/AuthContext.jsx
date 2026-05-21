import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('liveora_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('liveora_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve) => {
      const role = email.toLowerCase().includes('admin') ? 'admin' : 'user';
      const user = { email, role, uid: `mock-uid-${Date.now()}` };
      localStorage.setItem('liveora_user', JSON.stringify(user));
      setCurrentUser(user);
      resolve(user);
    });
  };

  const signup = (email, password) => {
    return new Promise((resolve) => {
      const role = email.toLowerCase().includes('admin') ? 'admin' : 'user';
      const user = { email, role, uid: `mock-uid-${Date.now()}` };
      localStorage.setItem('liveora_user', JSON.stringify(user));
      setCurrentUser(user);
      resolve(user);
    });
  };

  const logout = () => {
    return new Promise((resolve) => {
      localStorage.removeItem('liveora_user');
      setCurrentUser(null);
      resolve();
    });
  };

  const value = {
    currentUser,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
