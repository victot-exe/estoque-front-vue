<script setup lang="ts">
import type { EventoAgrupado, EventoEstoque } from '@/store'

const props = defineProps<{ evento: EventoAgrupado }>()
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-4 shadow">
    <div class="flex justify-between items-center mb-2">
      <div>
        <h2 class="text-lg font-semibold">{{ props.evento.evento }}</h2>
        <p class="text-sm text-gray-400">
          Data: {{ new Date(props.evento.dataDoEvento).toLocaleDateString() }}
        </p>
      </div>
      <div class="text-green-400 font-bold">
        Total: {{ props.evento.quantidadeTotal }}
      </div>
    </div>

    <div class="border-t border-gray-700 mt-2 pt-2">
      <h3 class="text-sm text-gray-300 mb-1">Estoques:</h3>
      <ul class="space-y-1">
        <li
          v-for="estoque in props.evento.estoques"
          :key="estoque.estoque_id"
          class="flex justify-between text-sm text-gray-300"
        >
          <div>
            <span class="font-medium">Produto:</span> {{ estoque.produto }} <br>
            <span class="font-medium">Validade:</span> {{ new Date(estoque.validade).toLocaleDateString() }}
          </div>
          <div class="font-medium">
            Qtd: {{ estoque.quantidade }}
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
