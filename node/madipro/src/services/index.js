import { api } from './api';

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const productService = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined))
    ).toString();
    return api.get(`/products${qs ? `?${qs}` : ''}`);
  },
  getOne: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.delete(`/products/${id}`),
  getReviews: (id) => api.get(`/products/${id}/reviews`),
  addReview: (id, data) => api.post(`/products/${id}/reviews`, data),
};

export const orderService = {
  place: (data) => api.post('/orders', data),
  getMy: () => api.get('/orders/my'),
  getOne: (id) => api.get(`/orders/${id}`),
  cancel: (id, reason) => api.put(`/orders/${id}/cancel`, { reason }),
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return api.get(`/orders${qs ? `?${qs}` : ''}`);
  },
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

export const userService = {
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.put('/users/password', data),
  getAddresses: () => api.get('/users/addresses'),
  addAddress: (data) => api.post('/users/addresses', data),
  updateAddress: (id, data) => api.put(`/users/addresses/${id}`, data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  setDefaultAddr: (id) => api.put(`/users/addresses/${id}/default`, {}),
  getAllUsers: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return api.get(`/users${qs ? `?${qs}` : ''}`);
  },
};

export const prescriptionService = {
  upload: (formData) => api.upload('/prescriptions', formData),
  getMy: () => api.get('/prescriptions/my'),
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return api.get(`/prescriptions${qs ? `?${qs}` : ''}`);
  },
  updateStatus: (id, data) => api.put(`/prescriptions/${id}/status`, data),
};

export const couponService = {
  validate: (code, orderTotal) => api.post('/coupons/validate', { code, orderTotal }),
  getAll: () => api.get('/coupons'),
  create: (data) => api.post('/coupons', data),
  update: (id, data) => api.put(`/coupons/${id}`, data),
  remove: (id) => api.delete(`/coupons/${id}`),
};
