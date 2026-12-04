import axios from 'axios';
import { TOKEN_KEY } from '../constants';

// API address comes from the environment (never hard-coded)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Send the token in the Authorization header on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turns any Axios error into a readable message
export const getErrorMessage = (err) =>
  err.response?.data?.message || (err.request ? 'Cannot reach the server. Please try again.' : err.message);

// ---- Auth ----
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// ---- Destinations ----
export const getDestinations = (params) => api.get('/destinations', { params });
export const getDestination = (id) => api.get(`/destinations/${id}`);
export const createDestination = (data) => api.post('/destinations', data);
export const updateDestination = (id, data) => api.put(`/destinations/${id}`, data);
export const deleteDestination = (id) => api.delete(`/destinations/${id}`);

// ---- Categories ----
export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

// ---- Trips ----
export const getTrips = (params) => api.get('/trips', { params });
export const getTrip = (id) => api.get(`/trips/${id}`);
export const createTrip = (data) => api.post('/trips', data);
export const updateTrip = (id, data) => api.put(`/trips/${id}`, data);
export const deleteTrip = (id) => api.delete(`/trips/${id}`);

// ---- Favourites ----
export const getFavorites = () => api.get('/favorites');
export const addFavorite = (destinationId) => api.post(`/favorites/${destinationId}`);
export const removeFavorite = (destinationId) => api.delete(`/favorites/${destinationId}`);

export default api;
