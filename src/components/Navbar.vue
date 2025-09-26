<template>
  <nav class="bg-blue-500 dark:bg-gray-800 p-4 flex items-center justify-between text-white transition-colors">
    <div class="flex space-x-4">
      <router-link to="/login" class="hover:underline">Login</router-link>
      <router-link to="/register" class="hover:underline">Registro</router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const isDark = ref(false)

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  localStorage.setItem('darkMode', isDark.value.toString())
}

// Inicializa a preferência do usuário
onMounted(() => {
  const saved = localStorage.getItem('darkMode')
  if (saved === 'true') {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})
</script>