import axios from 'axios'
import { store } from '../store'
import router from '../router' // Importe o seu roteador Vue

export const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' }
})

const publicRoutes = ['/login', '/register']

api.interceptors.request.use(config => {
  store.commit('setLoading', true)

  const token = store.state.token
  if (token && !publicRoutes.some(route => config.url?.endsWith(route))) {
    if (config.headers) {
      (config.headers as any)['Authorization'] = `Bearer ${token}`
    }
  }

  return config
}, error => {
  store.commit('setLoading', false)
  return Promise.reject(error)
})

api.interceptors.response.use(
  response => {
    store.commit('setLoading', false)
    return response
  },
  error => {
    store.commit('setLoading', false)
    if (error.response && error.response.status === 401) {
      store.commit('clearToken')
      router.push('/login')
    }
    return Promise.reject(error)
  }
)