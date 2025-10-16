<template>
  <nav class="bg-blue-500 dark:bg-gray-800 p-4 flex items-center justify-between text-white transition-colors">
    <div class="flex space-x-4">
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
      <button
        v-if="!isAuthRoute || isLoggedIn"
        @click="gerarRelatorio"
        :disabled="isGenerating"
        class="hover:underline disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
      >
        {{ isGenerating ? 'Gerando...' : 'Gerar Relatorio' }}
      </button>
    </div>
    <div>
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
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/services/api'

const store = useStore()
const router = useRouter()
const route = useRoute()

const isGenerating = ref(false)

const isAuthRoute = computed(() => ['/login', '/register'].includes(route.path))

const isLoggedIn = computed(() => store.getters.isLoggedIn)

const logout = async () => {
  await api.post('/logout')
  store.dispatch('logout')
  router.push('/login')
}

const gerarRelatorio = async () => {
  if (isGenerating.value) return;

  isGenerating.value = true;

  try {
    const response = await api.get('/exportar-relatorio', {
          responseType: 'blob'
        });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    
    const link = document.createElement('a');
    link.href = url;
    
    const dataFormatada = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `relatorio-${dataFormatada}.xlsx`);
    
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

  } catch (error) {
    console.error("Erro ao gerar relatório:", error);
    alert("Não foi possível gerar o relatório. Tente novamente mais tarde.");
  } finally {
    isGenerating.value = false;
  }
}
</script>