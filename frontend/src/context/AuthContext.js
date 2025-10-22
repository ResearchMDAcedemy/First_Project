// frontend/src/context/AuthContext.js

import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

// 1. Create the Context object
const AuthContext = createContext();

// 2. Create a custom hook for components to easily access the context
export const useAuth = () => useContext(AuthContext);

// 3. Create the Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false); // No initial loading

  // Function to handle login (called from Login.js)
  const login = async (email, password) => {
    setLoading(true);
    const config = { headers: { 'Content-Type': 'application/json' } };
    const body = { email, password };

    try {
      const res = await axios.post('http://localhost:5000/api/users/login', body, config);
      const token = res.data.token;
      localStorage.setItem('token', token);
      axios.defaults.headers.common['x-auth-token'] = token;

      // Fetch user data
      const userRes = await axios.get('http://localhost:5000/api/auth/user');
      setUser(userRes.data);
      return true;
    } catch (err) {
      console.error('Login failed:', err.response?.data?.message || err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Function to handle logout
  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['x-auth-token'];
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
