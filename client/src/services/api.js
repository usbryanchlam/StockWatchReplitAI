import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    console.log('Sending request with token:', token.substring(0, 20) + '...');
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.log('No token found in localStorage');
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 422) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  getGoogleAuthUrl: (redirectUri) => api.get('/auth/google-auth-url', { params: { redirect_uri: redirectUri } }),
  googleCallback: (code, redirectUri) => api.post('/auth/google-callback', { code, redirect_uri: redirectUri }),
  getCurrentUser: () => api.get('/auth/me'),
};

export const stocksAPI = {
  search: (query) => api.get('/stocks/search', { params: { q: query } }),
  getQuote: (symbol) => api.get(`/stocks/quote/${symbol}`),
};

export const watchlistAPI = {
  getWatchlist: () => api.get('/watchlist'),
  addToWatchlist: (symbol, companyName) => api.post('/watchlist', { symbol, company_name: companyName }),
  removeFromWatchlist: (itemId) => api.delete(`/watchlist/${itemId}`),
};

export const alertsAPI = {
  getAlerts: () => api.get('/alerts'),
  createAlert: (symbol, targetPrice, condition) => api.post('/alerts', { symbol, target_price: targetPrice, condition }),
  deleteAlert: (alertId) => api.delete(`/alerts/${alertId}`),
};

export default api;
