<script setup lang="ts">
import ProdutoRow from './ProdutoRow.vue'

interface Produto {
  produto_id: number
  produto: string
  estoque: any[]
}

interface Fornecedor {
  fornecedor_id: number
  fornecedor: string
  produtos: Produto[]
}

defineProps<{ fornecedor: Fornecedor }>()
</script>

<template>
  <div class="bg-gray-800 p-4 rounded-lg shadow mb-4">
    <h2 class="text-2xl font-semibold mb-4 text-white">{{ fornecedor.fornecedor }}</h2>

    <div class="overflow-x-auto">
      <table class="min-w-full text-left border border-gray-700">
        <thead class="bg-gray-700">
          <tr>
            <th class="px-4 py-2 border-b border-gray-600 text-white">Produto</th>
            <th class="px-4 py-2 border-b border-gray-600 text-white">Valor de Compra</th>
            <th class="px-4 py-2 border-b border-gray-600 text-white">Valor de Venda</th>
            <th class="px-4 py-2 border-b border-gray-600 text-white">Quantidade</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-700">
          <ProdutoRow
            v-for="produto in fornecedor.produtos"
            :key="produto.produto_id"
            :produto="produto"
          />
        </tbody>
      </table>
    </div>
  </div>
</template>
