import axios from 'axios';

const API_BASE = 'https://book-review-platformbackend.onrender.com/api';

const API = axios.create({ baseURL: API_BASE });

API.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default API;

