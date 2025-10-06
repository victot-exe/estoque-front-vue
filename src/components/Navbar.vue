<template>
  <nav class="bg-blue-500 dark:bg-gray-800 p-4 flex items-center justify-between text-white transition-colors">
    <div class="flex space-x-4">
      <!-- Sempre mostrar login/register nas rotas de autenticação -->
      <router-link 
        v-if="isAuthRoute || !isLoggedIn" 
        to="/login" 
        class="hover:underline"
      >
        Login
      </router-link>
      <router-link 
        v-if="isAuthRoute || !isLoggedIn" 
        to="/register" 
        class="hover:underline"
      >
        Registro
      </router-link>

      <router-link
      v-if="!isAuthRoute || isLoggedIn"
      to="/"
      >
      Home
      </router-link>

      <router-link
        v-if="!isAuthRoute || isLoggedIn"
        to="/eventos"
        >
        Eventos
      </router-link>
    </div>
    <div>
      <!-- Logout só aparece fora das páginas de login/register -->
      <button 
        v-if="isLoggedIn && !isAuthRoute" 
        @click="logout" 
        class="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition-colors"
      >
        Logout
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/services/api'

const store = useStore()
const router = useRouter()
const route = useRoute()

// Computed para saber se estamos em /login ou /register
const isAuthRoute = computed(() => ['/login', '/register'].includes(route.path))

// Computed para checar se o usuário está logado
const isLoggedIn = computed(() => store.getters.isLoggedIn)

const logout = async () => {
  await api.post('/logout')
  store.dispatch('logout')
  router.push('/login')
}
</script>