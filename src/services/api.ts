import axios from 'axios'
import { store } from '../store' // ajusta para o caminho do seu store

export const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' }
})

const publicRoutes = ['/login', '/register']

// Interceptor de requisição
api.interceptors.request.use(config => {
  // Ativa loading global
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

// Interceptor de resposta
api.interceptors.response.use(
  response => {
    store.commit('setLoading', false)
    return response
  },
  error => {
    store.commit('setLoading', false)
    return Promise.reject(error)
  }
)