import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// API functions
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/admin/login', { email, password }),
};

export const usersApi = {
  getAll: (params?: { page?: number; limit?: number; search?: string }) =>
    api.get('/admin/users', { params }),
  getById: (id: string) => api.get(`/admin/users/${id}`),
  update: (id: string, data: unknown) => api.put(`/admin/users/${id}`, data),
  delete: (id: string) => api.delete(`/admin/users/${id}`),
  getStats: () => api.get('/admin/users/stats'),
};

export const activitiesApi = {
  getAll: (params?: { type?: string; premium?: boolean }) =>
    api.get('/admin/activities', { params }),
  getById: (id: string) => api.get(`/admin/activities/${id}`),
  create: (data: unknown) => api.post('/admin/activities', data),
  update: (id: string, data: unknown) => api.put(`/admin/activities/${id}`, data),
  delete: (id: string) => api.delete(`/admin/activities/${id}`),
  uploadMedia: (id: string, formData: FormData) =>
    api.post(`/admin/activities/${id}/media`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const subscriptionsApi = {
  getAll: (params?: { status?: string; page?: number }) =>
    api.get('/admin/subscriptions', { params }),
  getStats: () => api.get('/admin/subscriptions/stats'),
  getRevenue: (period: string) =>
    api.get('/admin/subscriptions/revenue', { params: { period } }),
};

export const analyticsApi = {
  getDashboard: () => api.get('/admin/analytics/dashboard'),
  getUserGrowth: (period: string) =>
    api.get('/admin/analytics/user-growth', { params: { period } }),
  getEngagement: (period: string) =>
    api.get('/admin/analytics/engagement', { params: { period } }),
  getRetention: () => api.get('/admin/analytics/retention'),
};
