<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/services/api'
import FornecedorCard from './FornecedorCard.vue'
import FornecedorModal from './FornecedorModal.vue'

interface Item { id: number; validade: string; valorDeCompra: string; valorDeVenda: string; quantidade: number }
interface GrupoVenda { valorDeVenda: string; quantidade_total: number; itens: Item[] }
interface GrupoCompra { valorDeCompra: string; grupos_venda: GrupoVenda[] }
interface Estoque { validade: string; grupos_compra: GrupoCompra[] }
interface Produto { produto_id: number; produto: string; estoque: Estoque[] }
interface Fornecedor { fornecedor_id: number; fornecedor: string; produtos: Produto[] }

const fornecedores = ref<Fornecedor[]>([])
const isLoading = ref(false)

// tipagem do ref do componente modal
const modalRef = ref<InstanceType<typeof FornecedorModal> | null>(null)

const fetchFornecedores = async () => {
  try {
    isLoading.value = true
    const response = await api.get('/fornecedores/all-informations')
    fornecedores.value = response.data
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchFornecedores)

// função chamada quando o modal emitir 'created'
const onFornecedorCreated = () => {
  fetchFornecedores()
}

// função para abrir o modal (usa ref.value e o método exposto)
const openModal = () => {
  modalRef.value?.open?.()
}
</script>

<template>
  <div class="min-h-screen p-6 bg-gray-900 text-white relative">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Dashboard de Fornecedores</h1>
      <!-- chama a função openModal (evita usar atribuição/optional-chain no template) -->
      <button class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded transition-colors" @click="openModal">
        Novo Fornecedor
      </button>
    </div>

    <div v-if="isLoading" class="flex justify-center items-center py-20">
      <div class="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <div v-else class="space-y-6">
      <FornecedorCard
        v-for="fornecedor in fornecedores"
        :key="fornecedor.fornecedor_id"
        :fornecedor="fornecedor"
      />
    </div>

    <!-- modal: atribui ref para controlar via defineExpose -->
    <FornecedorModal ref="modalRef" @created="onFornecedorCreated" />
  </div>
</template>
