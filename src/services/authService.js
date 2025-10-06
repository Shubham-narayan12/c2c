import axios from 'axios';

// Use the API URL from environment variables or default to the proxy path
const API_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

// Create an axios instance with default configuration
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token to requests
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle auth errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // If the request returns 401 Unauthorized or 403 Forbidden, redirect to login
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

const AuthService = {
  // Login and get token
  login: async (email, password, role) => {
    try {
      const response = await axiosInstance.post('/auth/login', { email, password, role });
      if (response.data.token) {
        localStorage.setItem('adminToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('adminToken');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('adminToken');
  },

  // Get current token
  getToken: () => {
    return localStorage.getItem('adminToken');
  },

  // Validate token with backend
  validateToken: async () => {
    try {
      const response = await axiosInstance.post('/auth/validate-token');
      return response.data.valid;
    } catch (error) {
      return false;
    }
  },
};

export default AuthService;
export { axiosInstance };