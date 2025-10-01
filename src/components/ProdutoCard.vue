<script setup lang="ts">
import { ref } from 'vue'
import EstoqueCard from './EstoqueCard.vue'
import EstoqueModal from './EstoqueModal.vue'
import VendaModal from './VendaModal.vue'
import type { Produto, Estoque } from '@/store'
import { useStore } from 'vuex'

const props = defineProps<{ produto: Produto }>()

const expanded = ref(false)
const toggle = () => { expanded.value = !expanded.value }

const store = useStore();

const estoqueModalRef = ref<InstanceType<typeof EstoqueModal> | null>(null)
const openEstoqueModal = () => {
  estoqueModalRef.value?.open?.(props.produto.produto_id)
}

const vendaModalRef = ref<InstanceType<typeof VendaModal> | null>(null)
const openVendaModal = () => {
  vendaModalRef.value?.open?.(props.produto.produto_id)
}

const onEstoqueCreated = (novoEstoque: Estoque) => {
  props.produto.estoque.push(novoEstoque)
}

const onVendaCreated = () => {
  store.dispatch('fetchFornecedoresWithoutLoading')//TODO fazer uma função que faz o fetch mas sem definir o isLoading como true
}
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-3">
    <div class="flex items-center justify-between">
      <div>
        <div class="text-white font-medium">{{ props.produto.produto }}</div>
        <div class="text-gray-300 text-sm">Lotes: {{ props.produto.estoque?.length ?? 0 }}</div>
      </div>

      <div class="flex space-x-2">
        <button
          @click="openEstoqueModal"
          class="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white text-sm transition"
        >
          Novo Estoque
        </button>

        <button
          @click="openVendaModal"
          class="bg-purple-500 hover:bg-purple-600 px-3 py-1 rounded text-white text-sm transition"
        >
          Nova Venda
        </button>

        <button
          @click="toggle"
          class="text-blue-400 hover:text-blue-300 px-2 py-1 rounded text-sm transition"
          :aria-expanded="expanded"
        >
          <span v-if="!expanded">Ver estoques ▸</span>
          <span v-else>Fechar ▾</span>
        </button>
      </div>
    </div>

    <div v-if="expanded" class="mt-3 space-y-2 border-l-2 border-gray-700 pl-4">
      <EstoqueCard
        v-for="(estoque, idx) in props.produto.estoque || []"
        :key="`${props.produto.produto_id}-${estoque.validade}-${idx}`"
        :estoque="estoque"
      />
    </div>

    <EstoqueModal ref="estoqueModalRef" @created="onEstoqueCreated" />
    <VendaModal ref="vendaModalRef" @created="onVendaCreated" />
  </div>
</template>
