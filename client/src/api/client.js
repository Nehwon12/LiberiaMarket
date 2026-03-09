import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const assetUrl = (path = '') => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  const base = import.meta.env.VITE_ASSET_BASE_URL || 'http://localhost:5000';
  return `${base}${path}`;
};

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('liberia_market_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
