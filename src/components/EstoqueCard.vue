<script setup lang="ts">
import type { Estoque, GrupoVenda } from '@/store'
import { useStore } from 'vuex'
import VendaEstoqueModal from './VendaEstoqueModal.vue'
import { ref } from 'vue'

const props = defineProps<{ estoque: Estoque }>()
const store = useStore();

const vendaEstoqueModalRef = ref<InstanceType<typeof VendaEstoqueModal> | null>(null)

const openVendaModal = (grupoVenda: GrupoVenda) =>{
  if(grupoVenda.itens && grupoVenda.itens.length > 0){
    const estoqueId  = grupoVenda.itens[0].id
    vendaEstoqueModalRef.value?.open?.(estoqueId)
    
  }else{
    console.error("Sem id disponível")
  }
}

const onVendaCreated = () =>{
  store.dispatch('fetchFornecedoresWithoutLoading')
}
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
              <th class="pb-1">Ações</th>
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
              <td class="py-1 text-gray-100">
                <button
                  @click="openVendaModal(venda)"
                  class="bg-purple-500 hover:bg-purple-600 px-2 py-1 rounded text-white text-xs transition"
                  >
                    Vender</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <VendaEstoqueModal ref="vendaEstoqueModalRef" @created="onVendaCreated" />
  </div>
</template>