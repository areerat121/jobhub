import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import HomeView from '../views/HomeView.vue';
import LoginView from '../views/LoginView.vue';
import JobDetailView from '../views/JobDetailView.vue';
import DashboardView from '../views/DashboardView.vue';
import UsersView from '../views/UsersView.vue';
import MyApplicationsView from '../views/MyApplicationsView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/jobs/:id', name: 'job-detail', component: JobDetailView },
    {
      path: '/my-applications',
      name: 'my-applications',
      component: MyApplicationsView,
      meta: { requiresAuth: true, roles: ['customer'] }
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
      meta: { requiresAuth: true, roles: ['SuperAdmin', 'Admin', 'staff'] }
    },
    {
      path: '/users',
      name: 'users',
      component: UsersView,
      meta: { requiresAuth: true, roles: ['SuperAdmin'] }
    }
  ]
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.token) {
    return next('/login');
  }

  if (to.meta.roles && !to.meta.roles.includes(auth.user?.role)) {
    alert('คุณไม่มีสิทธิ์เข้าถึงหน้านี้');
    return next('/');
  }

  next();
});

export default router;