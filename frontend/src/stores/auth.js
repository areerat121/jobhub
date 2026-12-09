import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    isStaffOrAbove: (state) => ['SuperAdmin', 'Admin', 'staff'].includes(state.user?.role),
    isAdminOrAbove: (state) => ['SuperAdmin', 'Admin'].includes(state.user?.role),
    isSuperAdmin: (state) => state.user?.role === 'SuperAdmin',
  },
  actions: {
    async login(username, password) {
      const res = await axios.post('http://localhost:5090/api/auth/login', { username, password });
      this.token = res.data.token;
      this.user = res.data.user;
      localStorage.setItem('token', this.token);
      localStorage.setItem('user', JSON.stringify(this.user));
    },
    async register(payload) {
      await axios.post('http://localhost:5090/api/auth/register', payload);
    },
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
});
