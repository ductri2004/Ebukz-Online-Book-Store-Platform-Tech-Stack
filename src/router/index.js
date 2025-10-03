import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'
import { ElMessage } from 'element-plus'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    component: () => import('@/views/home/home-layout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/views/home/home.vue'),
      },
    ]
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/login.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/register.vue')
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('@/views/auth/reset-password.vue'),
    beforeEnter: (to, from, next) => {
      const code = store.getters.code;
      console.log(code);
      if (code) {
        next();
      }
      else {
        next({ name: 'home' });
      }
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user'))
  const isLoggedIn = !!user?.MANGUOIDUNG
  if (to.meta.requiresAuth && !isLoggedIn) {
    ElMessage.error('Bạn cần đăng nhập')
    next({ name: 'login' })
  } else {
    next()
  }
})
export default router
