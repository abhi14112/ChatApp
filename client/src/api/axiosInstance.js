import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://localhost:7039/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT from localStorage
axiosInstance.interceptors.request.use(
  (config) => {
    const raw = localStorage.getItem('auth-storage');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const token = parsed?.state?.token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // malformed storage — ignore
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — normalize error shape from ApiResponse<T>
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error?.response?.data;

    // Extract message from ApiResponse (PascalCase from middleware, camelCase from controller)
    const message =
      data?.Message ||
      data?.message ||
      data?.title ||
      error?.message ||
      'Something went wrong';

    // Extract detailed errors if present
    const errors = data?.Errors || data?.errors || null;

    // 401 — clear persisted auth and redirect to login
    if (error?.response?.status === 401) {
      localStorage.removeItem('auth-storage');
      window.location.href = '/login';
    }

    const err = new Error(message);
    err.errors = errors;
    err.statusCode = error?.response?.status;
    return Promise.reject(err);
  }
);

export default axiosInstance;
