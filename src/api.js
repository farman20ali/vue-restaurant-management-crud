import axios from 'axios';

const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || 'http://localhost:3000',
});

// Request middleware
api.interceptors.request.use(
  config => {
    // You can add auth headers or logging here
    return config;
  },
  error => Promise.reject(error)
);

// Response middleware
api.interceptors.response.use(
  response => response,
  error => {
    // Global error handling
    alert(error?.response?.data?.message || 'API Error');
    return Promise.reject(error);
  }
);

export default api;
