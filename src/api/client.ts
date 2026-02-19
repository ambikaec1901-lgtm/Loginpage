import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to handle errors globally if needed
client.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if error is due to network failure (backend down)
    if (!error.response) {
      console.warn('Network Error: Backend might be down. Using mock data for demo purposes if implemented.');
    }
    return Promise.reject(error);
  }
);

export default client;
