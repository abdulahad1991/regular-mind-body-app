import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let authToken: string | null = null;

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

export const adminApi = {
  setToken: (token: string) => {
    authToken = token;
  },

  clearToken: () => {
    authToken = null;
  },

  // Auth
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/admin-login', { email, password });
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Dashboard
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  // Users
  getUsers: async (page = 1, limit = 20) => {
    const response = await api.get('/admin/users', { params: { page, limit } });
    return response.data;
  },

  getUserById: async (id: string) => {
    const response = await api.get(`/admin/users/${id}`);
    return response.data;
  },

  updateUser: async (id: string, data: any) => {
    const response = await api.put(`/admin/users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: string) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Content
  getResets: async () => {
    const response = await api.get('/admin/resets');
    return response.data;
  },

  createReset: async (data: any) => {
    const response = await api.post('/admin/resets', data);
    return response.data;
  },

  updateReset: async (id: string, data: any) => {
    const response = await api.put(`/admin/resets/${id}`, data);
    return response.data;
  },

  deleteReset: async (id: string) => {
    const response = await api.delete(`/admin/resets/${id}`);
    return response.data;
  },

  // Analytics
  getAnalytics: async (period = '7d') => {
    const response = await api.get('/admin/analytics', { params: { period } });
    return response.data;
  },

  getUserGrowth: async (period = '30d') => {
    const response = await api.get('/admin/analytics/user-growth', { params: { period } });
    return response.data;
  },

  getEngagementMetrics: async () => {
    const response = await api.get('/admin/analytics/engagement');
    return response.data;
  },

  // Subscriptions
  getSubscriptionStats: async () => {
    const response = await api.get('/admin/subscriptions/stats');
    return response.data;
  },
};

export default api;
