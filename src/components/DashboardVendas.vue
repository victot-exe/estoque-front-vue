<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import EventoCard from './EventoCard.vue'
import type { EventoAgrupado } from '@/store'

const store = useStore()
const eventos = computed<EventoAgrupado[]>(() => store.getters.eventos)

onMounted(() => {
  if (!store.state.eventos.length) {
    store.dispatch('fetchEventos')
  }
})
</script>

<template>
  <div class="min-h-screen p-6 bg-gray-900 text-white">
    <h1 class="text-3xl font-bold mb-6">Dashboard de Vendas</h1>

    <div v-if="!eventos.length" class="text-gray-400">Nenhum evento encontrado.</div>

    <div v-else class="space-y-4">
      <EventoCard
        v-for="evento in eventos"
        :key="evento.evento + evento.dataDoEvento"
        :evento="evento"
      />
    </div>
  </div>
</template>
