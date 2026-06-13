import axios from 'axios';

const API = axios.create({
    
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
    timeout: 30000, // 30 seconds timeout for Gemini
});

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle errors globally
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.code === 'ECONNABORTED') {
            throw new Error('Request timed out. Gemini AI is taking too long. Please try again.');
        }
        if (!error.response) {
            throw new Error('Cannot connect to server. Make sure the backend is running.');
        }
        if (error.response.status === 401) {
            localStorage.clear();
            window.location.href = '/login';
        }
        throw error;
    }
);

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const diagnose = (data) => API.post('/diagnose', data);
export const getHistory = () => API.get('/history');

export default API;