<script setup lang="ts">
import { useStore } from 'vuex'
import { computed, ref } from 'vue'
import type { Fornecedor, Produto } from '@/store' 
import ProdutoCard from './ProdutoCard.vue'
import ProdutoModal from './ProdutoModal.vue'


const props = defineProps<{ fornecedor: Fornecedor }>()

const store = useStore()

const isLoading = computed(() => store.getters.isLoading)

const expanded = ref(false)
const toggle = () => { expanded.value = !expanded.value }

const produtoModalRef = ref<InstanceType<typeof ProdutoModal> | null>(null)

const openProdutoModal = () => {
  produtoModalRef.value?.open?.(props.fornecedor.fornecedor_id)
}

const onProdutoCreated = (novoProduto: Produto) => {
  props.fornecedor.produtos.push(novoProduto)
}

</script>

<template>
  <div class="bg-gray-800 rounded-lg shadow p-4">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-white text-lg font-semibold">{{ props.fornecedor.fornecedor }}</h3>
        <p class="text-gray-300 text-sm">
          Produtos: {{ props.fornecedor.produtos?.length ?? 0 }}
        </p>
      </div>

      <div class="flex space-x-2">

        <button
          @click="openProdutoModal"
          class="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white transition"
          :disabled="isLoading"
        >
          Novo Produto
        </button>

        <button
          @click="toggle"
          class="text-blue-400 hover:text-blue-300 px-3 py-1 rounded transition"
          :aria-expanded="expanded"
        >
          <span v-if="!expanded">Ver produtos ▸</span>
          <span v-else>Fechar ▾</span>
        </button>
      </div>
    </div>

    <div v-if="expanded" class="mt-4 space-y-3 border-l-2 border-gray-700 pl-4">
      <ProdutoCard
        v-for="produto in props.fornecedor.produtos || []"
        :key="produto.produto_id"
        :produto="produto"
      />
    </div>

    <ProdutoModal ref="produtoModalRef" @created="onProdutoCreated" />
  </div>
</template>