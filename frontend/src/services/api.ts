import axios from 'axios';
import type { ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

export default api;

// Auth API
export const authAPI = {
  register: (data: any) => api.post<ApiResponse>('/auth/register', data),
  login: (data: any) => api.post<ApiResponse>('/auth/login', data),
  getProfile: () => api.get<ApiResponse>('/auth/profile'),
  updateProfile: (data: any) => api.put<ApiResponse>('/auth/profile', data),
};

// Field API
export const fieldAPI = {
  getAll: () => api.get<ApiResponse>('/fields'),
  create: (data: any) => api.post<ApiResponse>('/fields', data),
  update: (id: string, data: any) => api.put<ApiResponse>(`/fields/${id}`, data),
  delete: (id: string) => api.delete<ApiResponse>(`/fields/${id}`),
};

// Crop API
export const cropAPI = {
  getAll: () => api.get<ApiResponse>('/crops'),
  create: (data: any) => api.post<ApiResponse>('/crops', data),
  update: (id: string, data: any) => api.put<ApiResponse>(`/crops/${id}`, data),
  delete: (id: string) => api.delete<ApiResponse>(`/crops/${id}`),
  scanDisease: (cropId: string, imageBase64: string) =>
    api.post<ApiResponse>(`/crops/${cropId}/disease-scan`, { imageBase64 }),
};

// Weather API
export const weatherAPI = {
  getWeather: (latitude: number, longitude: number) =>
    api.get<ApiResponse>('/weather', { params: { latitude, longitude } }),
  getAlerts: () => api.get<ApiResponse>('/weather/alerts'),
  checkSevere: (latitude: number, longitude: number) =>
    api.get<ApiResponse>('/weather/severe', { params: { latitude, longitude } }),
};

// Market API
export const marketAPI = {
  getPrices: (params?: any) => api.get<ApiResponse>('/market/prices', { params }),
  getTrends: (cropName: string, market: string) =>
    api.get<ApiResponse>('/market/trends', { params: { cropName, market } }),
  predictPrice: (data: any) => api.post<ApiResponse>('/market/predict', data),
  getPredictions: (cropName?: string) =>
    api.get<ApiResponse>('/market/predictions', { params: { cropName } }),
};

// Expense API
export const expenseAPI = {
  getAll: (params?: any) => api.get<ApiResponse>('/expenses', { params }),
  getSummary: () => api.get<ApiResponse>('/expenses/summary'),
  create: (data: any) => api.post<ApiResponse>('/expenses', data),
  update: (id: string, data: any) => api.put<ApiResponse>(`/expenses/${id}`, data),
  delete: (id: string) => api.delete<ApiResponse>(`/expenses/${id}`),
};

// Subsidy API
export const subsidyAPI = {
  getAll: () => api.get<ApiResponse>('/subsidies'),
  apply: (data: any) => api.post<ApiResponse>('/subsidies/apply', data),
  updateStatus: (id: string, data: any) =>
    api.put<ApiResponse>(`/subsidies/${id}`, data),
};

// Notification API
export const notificationAPI = {
  getAll: (unreadOnly?: boolean) =>
    api.get<ApiResponse>('/notifications', { params: { unreadOnly } }),
  markAsRead: (id: string) => api.put<ApiResponse>(`/notifications/${id}/read`),
  markAllAsRead: () => api.put<ApiResponse>('/notifications/read-all'),
  delete: (id: string) => api.delete<ApiResponse>(`/notifications/${id}`),
};
