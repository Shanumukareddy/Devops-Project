import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_BASE });

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('edupulse_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('edupulse_token');
      localStorage.removeItem('edupulse_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ───────────────────────────────────────────────
export const authAPI = {
  register: (data: { name: string; email: string; password: string; role: string; class?: string }) =>
    api.post('/auth/register', data),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me'),
};

// ── Students ───────────────────────────────────────────
export const studentsAPI = {
  getAll: () => api.get('/students'),
  getById: (id: string) => api.get(`/students/${id}`),
  getMyProfile: () => api.get('/students/me/profile'),
};

// ── Tasks (teacher-created, student-visible) ───────────
export const tasksAPI = {
  getAll: () => api.get('/tasks'),
  create: (data: { title: string; description: string; deadline: string; priority: string; assignedTo: string }) =>
    api.post('/tasks', data),
};

// ── Personal Tasks (student private) ──────────────────
export const personalTasksAPI = {
  getAll: () => api.get('/personal-tasks'),
  create: (data: { title: string; deadline?: string; priority?: string; notes?: string; taskRef?: string }) =>
    api.post('/personal-tasks', data),
  update: (id: string, data: Partial<{ completed: boolean; notes: string; title: string; deadline: string; priority: string }>) =>
    api.put(`/personal-tasks/${id}`, data),
  delete: (id: string) => api.delete(`/personal-tasks/${id}`),
};

// ── Dashboard ──────────────────────────────────────────
export const dashboardAPI = {
  teacher: () => api.get('/dashboard/teacher'),
  student: () => api.get('/dashboard/student'),
};

export default api;
