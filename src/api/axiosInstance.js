import axios from "axios";

// Create an axios instance with our API configuration
const axiosInstance = axios.create({
  // When using Vite dev server proxy, use relative URL
  // This will be proxied to http://localhost:5000/api/v1 by Vite's proxy
  baseURL: "/api/v1",
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  // Add timeout to avoid long-hanging requests
  timeout: 15000
});

// Log configuration for debugging
console.log("Axios instance configured with BASE URL:", "/api/v1", 
  "(Will be proxied to backend server during development)");

// Add request interceptor for authentication if needed
axiosInstance.interceptors.request.use(
  (config) => {
    // Log outgoing requests for debugging
    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
    
    // Add authentication if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Add response interceptor to handle common errors
axiosInstance.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    // Enhanced error logging
    if (error.response) {
      // The request was made and the server responded with a non-2xx status
      console.error(`❌ API Error ${error.response.status}: ${error.config?.url || 'unknown URL'}`);
      console.error("Response data:", error.response.data);
    } else if (error.request) {
      // The request was made but no response was received
      console.error(`❌ No response received: ${error.config?.url || 'unknown URL'}`);
      console.error("Request details:", error.request);
    } else {
      // Something happened in setting up the request
      console.error(`❌ Request setup error: ${error.message}`);
    }
    
    // Special handling for common errors
    if (error.code === 'ERR_NETWORK') {
      console.error('Network Error: API may be down or CORS issue. Make sure the backend server is running at http://localhost:5000');
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout: The API request took too long to respond');
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;
