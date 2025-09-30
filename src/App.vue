<script setup lang="ts">
import { computed } from 'vue'
import { store } from './store' // ajuste para o caminho correto do seu store
import Navbar from './components/Navbar.vue'
import Loading from './components/Loading.vue'

// Computed que observa o estado de loading global
const isLoading = computed(() => store.getters.isLoading)
</script>

<template>
  <Loading v-if="isLoading" />
  <Navbar />
  <router-view />
</template>

