import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({ baseURL: API_BASE, withCredentials: true });

api.interceptors.request.use(async (config) => {
  if (typeof window !== 'undefined') {
    const token = (window as any).__clerk_token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    const msg = err.response?.data?.error || 'Something went wrong';
    return Promise.reject(new Error(msg));
  }
);
