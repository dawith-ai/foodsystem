// public/js/api.js
const API_BASE = '/api';

const api = {
  getToken: () => localStorage.getItem('mfs_token'),
  setToken: (token) => localStorage.setItem('mfs_token', token),
  removeToken: () => localStorage.removeItem('mfs_token'),
  getUser: () => JSON.parse(localStorage.getItem('mfs_user') || 'null'),
  setUser: (user) => localStorage.setItem('mfs_user', JSON.stringify(user)),

  request: async (endpoint, options = {}) => {
    const token = api.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const config = {
      ...options,
      headers
    };

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, config);
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) {
          api.removeToken();
          window.location.hash = '#login';
        }
        throw new Error(data.error || '요청 처리 중 오류가 발생했습니다.');
      }
      return data;
    } catch (err) {
      console.error('API Error:', err);
      throw err;
    }
  },

  get: (endpoint) => api.request(endpoint, { method: 'GET' }),
  post: (endpoint, body) => api.request(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body) => api.request(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  del: (endpoint) => api.request(endpoint, { method: 'DELETE' }),

  login: async (user_id, password) => {
    const res = await api.post('/auth/login', { user_id, password });
    api.setToken(res.token);
    api.setUser(res.user);
    return res.user;
  },
  logout: () => {
    api.removeToken();
    api.setUser(null);
    window.location.hash = '#login';
  }
};
