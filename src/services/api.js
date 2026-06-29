import axios from 'axios';


const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const registerUser = (data) => api.post('/register', data);
export const loginUser = (data) => api.post('/login', data);
export const logoutUser = () => api.post('/logout');
export const getMe = () => api.get('/me');
export const updateProfile = (data) => api.put('/profile', data);
export const updatePassword = (data) => api.put('/password', data);
export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);
// PDFs
export const getPDFs = () => api.get('/pdfs');
export const uploadPDF = (formData) => api.post('/pdfs', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
});
export const deletePDF = (id) => api.delete(`/pdfs/${id}`);
export const updatePDF = (id, data) => api.put(`/pdfs/${id}`, data);
export const getSummary = (id) => api.get(`/pdfs/${id}/summary`);
export const regenerateSummary = (id) => api.post(`/pdfs/${id}/regenerate`);

export default api;