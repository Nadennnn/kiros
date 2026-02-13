import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error("[API Request Error]", error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error("[API Response Error]", error.response?.data || error.message);
    
    // Handle common error scenarios
    if (error.response) {
      // Server responded with error
      const status = error.response.status;
      const message = error.response.data?.detail || error.message;
      
      if (status === 404) {
        throw new Error(`Resource not found: ${message}`);
      } else if (status === 400) {
        throw new Error(`Bad request: ${message}`);
      } else if (status === 500) {
        throw new Error(`Server error: ${message}`);
      } else {
        throw new Error(message);
      }
    } else if (error.request) {
      // Request made but no response
      throw new Error("Cannot connect to server. Please check if the backend is running.");
    } else {
      // Something else happened
      throw new Error(error.message);
    }
  }
);
