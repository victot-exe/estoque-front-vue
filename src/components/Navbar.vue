<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/services/api'
import { token, clearToken } from '../stores/token'

const router = useRouter()
const route = useRoute()

const isAuthRoute = computed(() => ['/login', '/register'].includes(route.path))

const logout = async () => {
  try {
    await api.post('/logout')
    clearToken()          // atualiza token reativo global
    router.push('/login')
  } catch (error) {
    console.error('Erro ao fazer logout:', error)
  }
}
</script>

<template>
  <nav class="bg-blue-500 dark:bg-gray-800 p-4 flex items-center justify-between text-white transition-colors">
    <div class="flex space-x-4">
      <router-link v-if="!token && !isAuthRoute" to="/login" class="hover:underline">Login</router-link>
      <router-link v-if="!token && !isAuthRoute" to="/register" class="hover:underline">Registro</router-link>
    </div>
    <div>
      <button 
        v-if="token && !isAuthRoute" 
        @click="logout" 
        class="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition-colors"
      >
        Logout
      </button>
    </div>
  </nav>
</template>