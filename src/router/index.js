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
  },
  {
    path: '/admin',
    name: 'admin',
    meta: { requiresAdmin: true },
    component: () => import('@/views/admin/admin.vue'),
    children: [
      {
        path: 'book',
        name: 'admin-book',
        component: () => import('@/views/admin/admin-book.vue'),
      },
      {
        path: 'order',
        name: 'admin-order',
        component: () => import('@/views/admin/admin-order.vue'),
      },
      {
        path: 'report',
        name: 'admin-report',
        component: () => import('@/views/admin/admin-report.vue'),
      },
      {
        path: 'warehouse',
        name: 'admin-warehouse',
        component: () => import('@/views/admin/admin-warehouse.vue'),
      }
    ]
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})
router.beforeEach((to, from, next) => {
  const user = localStorage.getItem('user');
  const isAdmin = user ? JSON.parse(user).QUYEN == 'admin' : false;  
  if(to.meta.requiresAdmin && isAdmin){
    next();
  }else{
    ElMessage.error('Bạn không có quyền truy cập trang này!');
  }
})


export default router
