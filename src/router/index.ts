import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Home from '@/views/Home.vue'
import Eventos from '@/views/Eventos.vue'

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
    {
      path: '/eventos',
      name: 'Eventos',
      component: Eventos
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

