import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../store/authStore';

const routes = [
  { path: '/login', component: () => import('../views/Login.vue'), meta: { guest: true } },
  { path: '/', component: () => import('../views/Editor.vue'), meta: { requiresAuth: true } },
  { path: '/profile', component: () => import('../views/Profile.vue'), meta: { requiresAuth: true } }
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth) {
    if (!auth.isAuthenticated) {
      const token = localStorage.getItem('auth-token');
      if (token) {
        try { await auth.fetchUser(); } catch { next('/login'); return; }
      } else { next('/login'); return; }
    }
    next(); return;
  }
  if (to.meta.guest && auth.isAuthenticated) { next('/'); return; }
  next();
});

export default router;