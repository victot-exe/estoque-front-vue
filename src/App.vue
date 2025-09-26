<script setup lang="ts">
import { isLoading } from './stores/loading'
import Navbar from './components/Navbar.vue'
import Loading from './components/Loading.vue'
</script>

<template>
  <Loading v-if="isLoading" />
  <Navbar />
  <router-view />
</template>
