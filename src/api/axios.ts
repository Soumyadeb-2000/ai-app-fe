import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000', // Replace with your API URL
  timeout: 1000 * 60,
  headers: {
    'Content-Type': 'application/json',
    // Add other headers like 'Authorization' here if needed
  }
});

export default api;