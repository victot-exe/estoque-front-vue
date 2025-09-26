import { ref } from 'vue'

// Token reativo global
export const token = ref<string | null>(localStorage.getItem('token'))

// Função de login (atualiza token)
export const setToken = (newToken: string) => {
  localStorage.setItem('token', newToken)
  token.value = newToken
}

// Função de logout (limpa token)
export const clearToken = () => {
  localStorage.removeItem('token')
  token.value = null
}