import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Replace with your API URL
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    // Add other headers like 'Authorization' here if needed
  }
});

export default api;