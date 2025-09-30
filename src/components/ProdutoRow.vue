<script setup lang="ts">
interface Produto {
  produto_id: number
  produto: string
  estoque: any[]
}

defineProps<{ produto: Produto }>()
</script>

<template>
  <template v-for="estoque in produto.estoque" :key="estoque.validade">
    <template v-for="grupoCompra in estoque.grupos_compra" :key="grupoCompra.valorDeCompra">
      <template v-for="grupoVenda in grupoCompra.grupos_venda" :key="grupoVenda.valorDeVenda">
        <tr>
          <td class="px-4 py-2 border-b border-gray-700 text-white">{{ produto.produto }}</td>
          <td class="px-4 py-2 border-b border-gray-700 text-white">R$ {{ grupoCompra.valorDeCompra }}</td>
          <td class="px-4 py-2 border-b border-gray-700 text-white">R$ {{ grupoVenda.valorDeVenda }}</td>
          <td class="px-4 py-2 border-b border-gray-700 text-white">{{ grupoVenda.quantidade_total }}</td>
        </tr>
      </template>
    </template>
  </template>
</template>
