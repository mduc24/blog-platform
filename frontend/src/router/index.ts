import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/HomeView.vue'),
        },
      ],
    },
    {
      path: '/login',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        {
          path: '',
          name: 'login',
          component: () => import('@/views/auth/LoginView.vue'),
        },
      ],
    },
    {
      path: '/register',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        {
          path: '',
          name: 'register',
          component: () => import('@/views/auth/RegisterView.vue'),
        },
      ],
    },
  ],
})

// Navigation guard
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()

  // Route types
  const guestOnlyRoutes = ['login', 'register']
  const publicRoutes = ['home']

  const isGuestOnly = guestOnlyRoutes.includes(to.name as string)
  const isPublic = publicRoutes.includes(to.name as string)

  // Guest-only routes: redirect to home if already authenticated
  if (isGuestOnly && authStore.isAuthenticated) {
    return next({ name: 'home' })
  }

  // Public routes: allow everyone
  if (isPublic || isGuestOnly) {
    return next()
  }

  // Protected routes: redirect to login if not authenticated
  if (!authStore.isAuthenticated) {
    return next({ name: 'login' })
  }

  next()
})

export default router
