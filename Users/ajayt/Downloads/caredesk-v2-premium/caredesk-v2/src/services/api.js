// ── services/api.js ──────────────────────────────────────
// All API calls. Change BASE_URL for production.

import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/v1';

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT token on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cd_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Unwrap response or throw error message
api.interceptors.response.use(
  (res) => res.data,
  (err) => Promise.reject(new Error(err.response?.data?.message || err.message || 'Request failed'))
);

// ── Auth ─────────────────────────────────────────────────
export const registerHandler = (data) => api.post('/complaints/handlers', data);
export const loginHandler    = (data) => api.post('/complaints/handlers/login', data);

// ── Complaints — Public ──────────────────────────────────
export const createComplaint = (data)   => api.post('/complaints/', data);
export const getMyHistory    = (params) => api.get('/complaints/my-history', { params });

// ── Complaints — Handler ─────────────────────────────────
export const getHandlerComplaints  = (params) => api.get('/complaints/handler/complaints', { params });
export const pickupComplaint       = (id)     => api.post(`/complaints/${id}/resolve`);
export const updateComplaintStatus = (id, d)  => api.put(`/complaints/${id}/status`, d);
export const getComplaintTimeline  = (id)     => api.get(`/complaints/${id}/timeline`);

export default api;
