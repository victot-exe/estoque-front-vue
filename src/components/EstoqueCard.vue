<script setup lang="ts">
interface GrupoVenda { valorDeVenda: string; quantidade_total: number; itens: any[] }
interface GrupoCompra { valorDeCompra: string; grupos_venda: GrupoVenda[] }
interface Estoque { validade: string; grupos_compra: GrupoCompra[] }

const props = defineProps<{ estoque: Estoque }>()
</script>

<template>
  <div class="bg-gray-700 rounded p-2 text-sm text-gray-200">
    <div class="mb-2">
      <div class="text-white font-semibold">Validade: {{ props.estoque.validade }}</div>
      <div class="text-gray-300 text-xs">Grupos: {{ props.estoque.grupos_compra?.length ?? 0 }}</div>
    </div>

    <div class="space-y-2">
      <div
        v-for="(grupoCompra, gIndex) in props.estoque.grupos_compra || []"
        :key="`gc-${gIndex}-${props.estoque.validade}`"
        class="bg-gray-600 rounded p-2"
      >
        <div class="text-gray-100 text-sm font-medium">Compra: {{ grupoCompra.valorDeCompra }}</div>

        <table class="w-full text-sm mt-2">
          <thead>
            <tr class="text-left text-gray-200/80">
              <th class="pb-1">Venda</th>
              <th class="pb-1">Quantidade</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(venda, vIndex) in grupoCompra.grupos_venda || []"
              :key="`v-${gIndex}-${vIndex}-${props.estoque.validade}`"
              class="border-t border-gray-600"
            >
              <td class="py-1 text-gray-100">{{ venda.valorDeVenda }}</td>
              <td class="py-1 text-gray-100">{{ venda.quantidade_total }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
