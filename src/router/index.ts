import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'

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
    }
  ],
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  // Se o usuário estiver logado e tentar acessar login ou register → redireciona pra home
  if (token && (to.path === '/login' || to.path === '/register')) {
    return next('/')
  }

  // Rotas privadas: se não tiver token, redireciona para login
  const privateRoutes = ['/'] // lista de rotas protegidas
  if (privateRoutes.includes(to.path) && !token) {
    return next('/login')
  }

  next()
})


export default router

