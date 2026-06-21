import api from './client';

export const authApi = {
  register: (data) => api.post('/auth/register', data).then((r) => r.data),
  login: (data) => api.post('/auth/login', data).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data),
};

export const issueApi = {
  categories: () => api.get('/issues/categories').then((r) => r.data),
  listMine: () => api.get('/issues').then((r) => r.data),
  get: (id) => api.get(`/issues/${id}`).then((r) => r.data),
  create: (formData) =>
    api
      .post('/issues', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
};

export const adminApi = {
  list: (params) => api.get('/admin/issues', { params }).then((r) => r.data),
  setStatus: (id, body) =>
    api.patch(`/admin/issues/${id}/status`, body).then((r) => r.data),
  stats: () => api.get('/admin/stats').then((r) => r.data),
};
