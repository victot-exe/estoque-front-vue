<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import FornecedorCard from './FornecedorCard.vue'
import FornecedorModal from './FornecedorModal.vue'
import type { Fornecedor } from '@/store'

const store = useStore()

const modalRef = ref<InstanceType<typeof FornecedorModal> | null>(null)
const selectedFornecedorId = ref<number | null>(null)

const fornecedoresDropdown = computed(() => store.state.fornecedoresSimples)

const fornecedoresExibicao = computed(() => {
  if (selectedFornecedorId.value === null) {
    return store.getters.fornecedores
  }
  return store.getters.fornecedores.filter(
    (f: Fornecedor) => f.fornecedor_id === selectedFornecedorId.value
  )
})

onMounted(() => {
  if (!store.state.fornecedores.length) {
    store.dispatch('fetchFornecedores')
  }
  if (!store.state.fornecedoresSimples.length) {
    store.dispatch('fetchFornecedoresDropdownList')
  }
})

const onFornecedorCreated = () => {
  store.dispatch('fetchFornecedoresWithoutLoading')
  store.dispatch('fetchFornecedoresDropdownList')
}

const openModal = () => {
  modalRef.value?.open?.()
}
</script>

<template>
  <div class="min-h-screen p-6 bg-gray-900 text-white">
    
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Dashboard de Fornecedores</h1>
      <button
        @click="openModal"
        class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded transition-colors"
      >
        Novo Fornecedor
      </button>
    </div>

    <div class="mb-8">
        <label for="fornecedor-select" class="block text-sm font-medium mb-2">Filtrar por Fornecedor:</label>
        <select
            id="fornecedor-select"
            v-model="selectedFornecedorId"
            class="block w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 text-white"
        >
            <option :value="null">-- Mostrar Todos --</option>
            <option 
                v-for="fornecedor in fornecedoresDropdown" 
                :key="fornecedor.id" 
                :value="fornecedor.id"
            >
                {{ fornecedor.nome }}
            </option>
        </select>
    </div>

    <div class="space-y-4">
      <div v-if="!fornecedoresExibicao.length" class="text-center py-10 text-gray-400">
        Nenhum fornecedor encontrado.
      </div>

      <FornecedorCard
        v-else
        v-for="fornecedor in fornecedoresExibicao"
        :key="fornecedor.fornecedor_id"
        :fornecedor="fornecedor"
      />
    </div>

    <FornecedorModal 
      ref="modalRef" 
      @created="onFornecedorCreated" 
    />
  </div>
</template>