import axios from 'axios'
import { isLoading } from '../stores/loading'

export const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' }
})

const publicRoutes = ['/login', '/register']

api.interceptors.request.use(config => {
  isLoading.value = true

  const token = localStorage.getItem('token')
  if (token && !publicRoutes.some(route => config.url?.endsWith(route))) {
    if (config.headers) {
      (config.headers as any)['Authorization'] = `Bearer ${token}`
    }
  }

  return config
}, error => {
  isLoading.value = false
  return Promise.reject(error)
})

api.interceptors.response.use(
  response => {
    isLoading.value = false
    return response
  },
  error => {
    isLoading.value = false
    return Promise.reject(error)
  }
)
