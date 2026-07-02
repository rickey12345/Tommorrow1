import { reactive } from 'vue';
import api from './api.js';

const state = reactive({
  user: null,
  token: localStorage.getItem('auth-token') || null,
  isAuthenticated: !!localStorage.getItem('auth-token')
});

export const useAuthStore = () => {
  const setAuth = (token, user) => {
    state.token = token; state.user = user; state.isAuthenticated = true;
    localStorage.setItem('auth-token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };
  const clearAuth = () => {
    state.token = null; state.user = null; state.isAuthenticated = false;
    localStorage.removeItem('auth-token');
    delete api.defaults.headers.common['Authorization'];
  };
  const login = async (username, password) => {
    try {
      const res = await api.post('/auth/login', { username, password });
      setAuth(res.data.token, res.data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    }
  };
  const register = async (username, email, password) => {
    try {
      const res = await api.post('/auth/register', { username, email, password });
      setAuth(res.data.token, res.data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' };
    }
  };
  const fetchUser = async () => {
    if (!state.token) throw new Error('No token');
    const res = await api.get('/auth/profile');
    state.user = res.data.user;
    return state.user;
  };
  const updateProfile = async (profileData) => {
    const res = await api.put('/auth/profile', profileData);
    state.user = res.data.user;
    return state.user;
  };
  const logout = () => clearAuth();

  if (state.token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${state.token}`;
  }
  return { ...state, login, register, fetchUser, updateProfile, logout };
};