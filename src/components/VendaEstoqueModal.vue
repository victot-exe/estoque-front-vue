<script setup lang="ts">
import { ref } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const emit = defineEmits(['created'])

const isVisible = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const estoqueId = ref<number | null>(null)
const eventoDescricao = ref('')
const quantidade = ref<number | null>(null)

const open = (id: number) => {
  estoqueId.value = id
  eventoDescricao.value = `Evento fogo no parquinho`
  quantidade.value = null
  errorMessage.value = ''
  isVisible.value = true
}

const close = () => {
  isVisible.value = false
}

defineExpose({ open })

const handleSubmit = async () => {
  if (!estoqueId.value || !eventoDescricao.value || !quantidade.value || quantidade.value <= 0) {
    errorMessage.value = 'Por favor, preencha todos os campos corretamente.'
    return
  }

  isLoading.value = true
  errorMessage.value = ''

  const payload = {
    evento: eventoDescricao.value,
    dataDoEvento: new Date().toISOString().split('T')[0], // Data de hoje no formato YYYY-MM-DD
    estoque_id: estoqueId.value,
    quantidade: quantidade.value
  }

  try {
    await store.dispatch('realizarVendaEstoque', payload)
    emit('created')
    close()
  } catch (error) {
    console.error('Erro ao realizar venda:', error)
    errorMessage.value = 'Ocorreu um erro ao tentar registrar a venda. Tente novamente.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center">
    <div 
      class="absolute inset-0 backdrop-blur-sm bg-black/20"
      @click="close"
    ></div>

    <div class="relative z-10 bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md text-white">
      <h2 class="text-2xl font-bold mb-4">Registrar Venda do Estoque</h2>

      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label for="evento" class="block text-sm font-medium mb-1">Descrição do Evento</label>
          <input
            type="text"
            id="evento"
            v-model="eventoDescricao"
            class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div class="mb-6">
          <label for="quantidade" class="block text-sm font-medium mb-1">Quantidade</label>
          <input
            type="number"
            id="quantidade"
            v-model="quantidade"
            class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            min="1"
          />
        </div>

        <p v-if="errorMessage" class="text-red-400 text-sm mb-4">{{ errorMessage }}</p>

        <div class="flex justify-end space-x-3">
          <button @click="close" type="button" class="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded transition-colors">
            Cancelar
          </button>
          <button type="submit" :disabled="isLoading" class="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="isLoading">Salvando...</span>
            <span v-else>Salvar Venda</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>