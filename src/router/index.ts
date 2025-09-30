import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Home from '@/views/Home.vue'
import Loading from '@/components/Loading.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/register',
      name: 'Register',
      component: Register
    },
    {
      path: '/',
      name: 'Home',
      component: Home
    },
  ],
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  // Se o usuário estiver logado e tentar acessar login ou register → redireciona pra home
  if (token && (to.path === '/login' || to.path === '/register')) {
    return next('/')
  }

  const privateRoutes = ['/']
  if (privateRoutes.includes(to.path) && !token) {
    return next('/login')
  }

  next()
})


export default router

