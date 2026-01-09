import { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persistSession = (userData, userToken) => {
    localStorage.setItem('token', userToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(() => userData);
    setToken(() => userToken);
  };

  const login = async (identifier, password) => {
    if (
      identifier?.trim().toLowerCase() === 'admin' &&
      password === 'admin'
    ) {
      try {
        const response = await axiosInstance.post('/auth/admin-login', {
          username: identifier,
          password,
        });
        
        const { data } = response.data;
        const { user: adminUser, token: adminToken } = data;
        persistSession(adminUser, adminToken);
        return { success: true, user: adminUser };
      } catch (error) {
        return {
          success: false,
          message: error.response?.data?.message || 'Admin login failed',
        };
      }
    }

    try {
      const response = await axiosInstance.post('/auth/login', {
        email: identifier,
        password,
      });

      const { data } = response.data;
      const { user: userData, token: userToken } = data;
      const hydratedUser = { ...userData, role: userData.role || 'resident' };

      persistSession(hydratedUser, userToken);

      return { success: true, user: hydratedUser };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  const register = async (userData) => {
    try {
      const payload = { ...userData, role: 'resident' };
      const response = await axiosInstance.post('/auth/register', payload);

      const { data } = response.data;
      const { user: newUser, token: userToken } = data;
      const hydratedUser = { ...newUser, role: 'resident' };

      persistSession(hydratedUser, userToken);

      return { success: true, user: hydratedUser };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed',
      };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value = {
    user,
    token,
    setUser, // Export setUser for profile updates
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};