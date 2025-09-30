<script setup lang="ts">
import { ref } from 'vue'
import EstoqueCard from './EstoqueCard.vue'
import EstoqueModal from './EstoqueModal.vue'
import VendaModal from './VendaModal.vue'
import type { Produto, Estoque } from '@/store'

const props = defineProps<{ produto: Produto }>()

const expanded = ref(false)
const toggle = () => { expanded.value = !expanded.value }

// Modal Estoque
const estoqueModalRef = ref<InstanceType<typeof EstoqueModal> | null>(null)
const openEstoqueModal = () => {
  estoqueModalRef.value?.open?.(props.produto.produto_id)
}

// Modal Venda
const vendaModalRef = ref<InstanceType<typeof VendaModal> | null>(null)
const openVendaModal = () => {
  vendaModalRef.value?.open?.(props.produto.produto_id)
}

// Recebe evento de estoque criado
const onEstoqueCreated = (novoEstoque: Estoque) => {
  props.produto.estoque.push(novoEstoque)
}

// Recebe evento de venda criada (opcional, se quiser atualizar alguma lista)
const onVendaCreated = () => {
  // Aqui você pode emitir algo para atualizar um dashboard de vendas se houver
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
        <!-- Botão Novo Estoque -->
        <button
          @click="openEstoqueModal"
          class="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white text-sm transition"
        >
          Novo Estoque
        </button>

        <!-- Botão Nova Venda -->
        <button
          @click="openVendaModal"
          class="bg-purple-500 hover:bg-purple-600 px-3 py-1 rounded text-white text-sm transition"
        >
          Nova Venda
        </button>

        <!-- Toggle Estoques -->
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

    <!-- Modais -->
    <EstoqueModal ref="estoqueModalRef" @created="onEstoqueCreated" />
    <VendaModal ref="vendaModalRef" @created="onVendaCreated" />
  </div>
</template>
