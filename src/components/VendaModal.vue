<script setup lang="ts">
import { ref, reactive, defineEmits, defineExpose } from 'vue'
import { api } from '@/services/api'

const props = defineProps<{ produtoId?: number }>()

const show = ref(false)
const isLoading = ref(false)

const form = reactive({
  evento: '',
  dataDoEvento: '',
  quantidade: 0
})

const emit = defineEmits<{
  (e: 'created'): void
}>()

let produtoIdInterno = ref<number | null>(null)

// Abrir modal
const open = (produtoId: number) => {
  produtoIdInterno.value = produtoId
  form.evento = ''
  form.dataDoEvento = ''
  form.quantidade = 0
  show.value = true
}

// Fechar modal
const close = () => { show.value = false }

// Criar venda
const criarVenda = async () => {
  try {
    if (!produtoIdInterno.value) throw new Error('Produto não definido')
    isLoading.value = true

    await api.post('/eventos/vender', {
      produto_id: produtoIdInterno.value,
      evento: form.evento,
      dataDoEvento: form.dataDoEvento,
      quantidade: form.quantidade
    })

    emit('created')
    close()
  } catch (err) {
    console.error('Erro ao criar venda:', err)
  } finally {
    isLoading.value = false
  }
}

defineExpose({ open, close })
</script>

<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center">
    <!-- overlay com blur -->
    <div
      class="absolute inset-0 backdrop-blur-sm bg-black/20"
      @click="close"
    ></div>

    <div class="relative bg-gray-800 text-white p-6 rounded-lg w-full max-w-md z-10">
      <button class="absolute top-2 right-2 text-gray-300 hover:text-white" @click="close">✕</button>
      <h2 class="text-xl font-bold mb-4">Registrar Nova Venda</h2>

      <form @submit.prevent="criarVenda" class="space-y-4">
        <input
          v-model="form.evento"
          type="text"
          placeholder="Evento"
          class="w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
        <input
          v-model="form.dataDoEvento"
          type="date"
          placeholder="Data do Evento"
          class="w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
        <input
          v-model.number="form.quantidade"
          type="number"
          placeholder="Quantidade"
          class="w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />

        <button
          type="submit"
          class="w-full bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded transition-colors"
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
