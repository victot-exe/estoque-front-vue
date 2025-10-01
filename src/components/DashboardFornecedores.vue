<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import FornecedorCard from './FornecedorCard.vue'
import FornecedorModal from './FornecedorModal.vue'
import type { Fornecedor } from '@/store'

const store = useStore()

const fornecedores = computed(() => store.getters.fornecedores)

const modalRef = ref<InstanceType<typeof FornecedorModal> | null>(null)

onMounted(() =>{
  if (!store.state.fornecedores.length) {
    store.dispatch('fetchFornecedores')
  }
})

const onFornecedorCreated = (novoFornecedor: Fornecedor) => {
  store.commit('setFornecedores', [...store.state.fornecedores, novoFornecedor])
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

    <div class="space-y-4">
      <FornecedorCard
        v-for="fornecedor in fornecedores"
        :key="fornecedor.fornecedor_id"
        :fornecedor="fornecedor"
      />
    </div>

    <FornecedorModal 
      ref="modalRef" 
      @created="(fornecedor: Fornecedor) => onFornecedorCreated(fornecedor)" 
    />
  </div>
</template>