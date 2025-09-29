import axios from 'axios';

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000', // Replace with your backend base URL
  withCredentials: true, // Important for sending cookies with requests
});

// Add request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Add any necessary headers or logic here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if the error status is 401 (Unauthorized) and if it's not a retry attempt
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Request a new access token using the refresh token
        await axiosInstance.post('/authlogin/refresh-token');

        // Retry the original request with the new access token
        return axiosInstance(originalRequest);
      } catch (err) {
        // Handle token refresh failure (e.g., redirect to login)
        console.error('Token refresh failed:', err);
        // Optional: Redirect to login or show an error message
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;