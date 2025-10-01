<script setup lang="ts">
import { ref, reactive, defineEmits, defineExpose } from 'vue'
import { api } from '@/services/api'
import type { Estoque } from '@/store'


const props = defineProps<{ produtoId?: number }>()

const show = ref(false)
const isLoading = ref(false)

const form = reactive({
  valorDeCompra: 0,
  valorDeVenda: 0,
  validade: '',
  quantidade: 0
})

const emit = defineEmits<{
  (e: 'created', estoque: Estoque): void
}>()

let produtoIdInterno = ref<number | null>(null)

const open = (produtoId: number) => {
  produtoIdInterno.value = produtoId
  form.valorDeCompra = 0
  form.valorDeVenda = 0
  form.validade = ''
  form.quantidade = 0
  show.value = true
}

const close = () => { show.value = false }

const criarEstoque = async () => {
  try {
    if (!produtoIdInterno.value) throw new Error('Produto não definido')
    isLoading.value = true

    const { data } = await api.post('/estoques', {
      produto_id: produtoIdInterno.value,
      valorDeCompra: form.valorDeCompra,
      valorDeVenda: form.valorDeVenda,
      validade: form.validade,
      quantidade: form.quantidade
    })

    const novoEstoque: Estoque = {
      validade: data.validade,
      grupos_compra: [
        {
          valorDeCompra: data.valorDeCompra,
          grupos_venda: [
            {
              valorDeVenda: data.valorDeVenda,
              quantidade_total: data.quantidade,
              itens: [data]
            }
          ]
        }
      ]
    }
    emit('created', novoEstoque)
    close()
  } catch (err) {
    console.error('Erro ao criar estoque:', err)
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
      <h2 class="text-xl font-bold mb-4">Adicionar Estoque</h2>

      <form @submit.prevent="criarEstoque" class="space-y-5">

        <div class="relative">
          <input
            v-model.number="form.valorDeCompra"
            type="number"
            step="0.01"
            id="valorCompra"
            placeholder=" "
            class="peer w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <label
            for="valorCompra"
            class="absolute left-3 top-1 text-blue-400 text-sm"
          >
            Valor de Compra
          </label>
        </div>

        <div class="relative">
          <input
            v-model.number="form.valorDeVenda"
            type="number"
            step="0.01"
            id="valorVenda"
            placeholder=" "
            class="peer w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <label
            for="valorVenda"
            class="absolute left-3 top-1 text-blue-400 text-sm"
          >
            Valor de Venda
          </label>
        </div>

        <div class="relative">
          <input
            v-model="form.validade"
            type="date"
            id="validade"
            placeholder=" "
            class="peer w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <label
            for="validade"
            class="absolute left-3 top-1 text-blue-400 text-sm"
          >
            Validade
          </label>
        </div>

        <div class="relative">
          <input
            v-model.number="form.quantidade"
            type="number"
            id="quantidade"
            placeholder=" "
            class="peer w-full p-3 pt-5 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <label
            for="quantidade"
            class="absolute left-3 top-1 text-blue-400 text-sm"
          >
            Quantidade
          </label>
        </div>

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
