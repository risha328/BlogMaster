import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5010';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  register: async (data: { name: string; email: string; password: string; confirmPassword: string }) => {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, data);
    return response.data;
  },
  login: async (data: { email: string; password: string }) => {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, data);
    return response.data;
  },
};

export default api;
