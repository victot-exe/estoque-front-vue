<script setup lang="ts">
import { ref, reactive, defineEmits, defineExpose } from 'vue'
import { api } from '@/services/api'
import type { Fornecedor } from '@/store'

const show = ref(false)
const isLoading = ref(false)



const form = reactive({
  nome: '',
  telefone: ''
})

const emit = defineEmits<{
  (e: 'created', fornecedor: Fornecedor): void
}>()

const open = () => { show.value = true }
const close = () => { show.value = false }

const criarFornecedor = async () => {
  try {
    isLoading.value = true
    const {data} = await api.post('/fornecedores', { nome: form.nome, telefone: form.telefone })

    const fornecedorParaComponent: Fornecedor = {
      fornecedor_id: data.id,
      fornecedor: data.nome,
      produtos: []
    }

    emit('created', fornecedorParaComponent)

    form.nome = ''
    form.telefone = ''
    close()
  } catch (err) {
    console.error('Erro ao criar fornecedor:', err)
  } finally {
    isLoading.value = false
  }
}

defineExpose({ open, close })
</script>

<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center">
    
    <div
      class="absolute inset-0 backdrop-blur-sm bg-black/20"
      @click="close"
    ></div>

    <div class="relative bg-gray-800 text-white p-6 rounded-lg w-full max-w-md z-10">
      <button class="absolute top-2 right-2 text-gray-300 hover:text-white" @click="close">✕</button>
      <h2 class="text-xl font-bold mb-4">Criar Novo Fornecedor</h2>

      <form @submit.prevent="criarFornecedor" class="space-y-4">
        <input
          v-model="form.nome"
          type="text"
          placeholder="Nome do fornecedor"
          class="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          v-model="form.telefone"
          type="text"
          placeholder="Telefone"
          class="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          class="w-full bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded transition-colors"
          :disabled="isLoading"
        >
          <span v-if="!isLoading">Salvar</span>
          <span v-else class="inline-flex items-center">
            <svg class="animate-spin mr-2 h-4 w-4 text-white" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
            </svg>
            Enviando...
          </span>
        </button>
      </form>
    </div>
  </div>
</template>