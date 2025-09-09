// src/app/api.ts
import axios from 'axios';

// Use the API root as baseURL (avoid duplicating '/api' in calls)
export const api = axios.create({
  baseURL: 'https://localhost:5213'
});

// Attach token to every request automatically
api.interceptors.request.use(config => {
  try {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    console.warn('[api] interceptor read token failed', err);
  }
  return config;
}, error => Promise.reject(error));
